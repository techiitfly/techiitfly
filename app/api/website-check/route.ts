import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

type Check = { id: string; label: string; status: "pass" | "warn" | "fail"; detail: string };

const UA = "Mozilla/5.0 (compatible; TechIITFly-WebsiteChecker/1.0; +https://www.techiitfly.com/website-checker)";
const MAX_BYTES = 600_000;
const TIMEOUT_MS = 10_000;
const MAX_REDIRECTS = 5;

// Best-effort limit per server instance: 8 checks a minute per visitor.
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 8;
}

function isPrivateAddress(ip: string): boolean {
  const v = isIP(ip);
  if (v === 4) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 192 && b === 0) ||
      (a === 198 && (b === 18 || b === 19))
    );
  }
  if (v === 6) {
    const s = ip.toLowerCase();
    if (s === "::" || s === "::1") return true;
    if (s.startsWith("fc") || s.startsWith("fd") || s.startsWith("fe8") || s.startsWith("fe9") || s.startsWith("fea") || s.startsWith("feb") || s.startsWith("ff")) return true;
    const mapped = s.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (mapped) return isPrivateAddress(mapped[1]);
    if (s.startsWith("::ffff:") || s.startsWith("64:ff9b:")) return true;
    return false;
  }
  return true;
}

/** Only public http(s) addresses on the default ports are allowed. */
async function assertPublic(u: URL): Promise<void> {
  if (u.protocol !== "http:" && u.protocol !== "https:") throw new Error("blocked");
  if (u.port && u.port !== "80" && u.port !== "443") throw new Error("blocked");
  if (u.username || u.password) throw new Error("blocked");
  const host = u.hostname.replace(/^\[|\]$/g, "");
  if (isIP(host)) throw new Error("blocked");
  if (!host.includes(".") || host.endsWith(".local") || host.endsWith(".internal") || host.endsWith(".localhost")) throw new Error("blocked");
  let addrs: { address: string }[] = [];
  try {
    addrs = await lookup(host, { all: true });
  } catch {
    throw new Error("notfound");
  }
  if (addrs.length === 0) throw new Error("notfound");
  if (addrs.some((a) => isPrivateAddress(a.address))) throw new Error("blocked");
}

async function get(start: URL): Promise<{ final: URL; status: number; html: string; ms: number; hops: string[] }> {
  let url = start;
  const hops: string[] = [];
  const t0 = Date.now();
  for (let i = 0; i <= MAX_REDIRECTS; i++) {
    await assertPublic(url);
    const res = await fetch(url, {
      redirect: "manual",
      headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
      hops.push(url.protocol);
      url = new URL(res.headers.get("location")!, url);
      await res.body?.cancel();
      continue;
    }
    let html = "";
    const reader = res.body?.getReader();
    if (reader) {
      const dec = new TextDecoder("utf-8", { fatal: false });
      let total = 0;
      while (total < MAX_BYTES) {
        const { done, value } = await reader.read();
        if (done) break;
        total += value.byteLength;
        html += dec.decode(value, { stream: true });
      }
      await reader.cancel().catch(() => {});
    }
    return { final: url, status: res.status, html, ms: Date.now() - t0, hops };
  }
  throw new Error("too many redirects");
}

function normalise(input: string): URL | null {
  let s = input.trim();
  if (!s || s.length > 200) return null;
  if (!/^https?:\/\//i.test(s)) s = "https://" + s;
  try {
    const u = new URL(s);
    return new URL(`${u.protocol}//${u.hostname}/`);
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip)) return Response.json({ error: "Too many checks. Please wait a minute and try again." }, { status: 429 });

  let raw = "";
  try {
    const body = (await request.json()) as { url?: unknown };
    raw = typeof body.url === "string" ? body.url : "";
  } catch {
    return Response.json({ error: "Please enter a website address." }, { status: 400 });
  }
  const target = normalise(raw);
  if (!target) return Response.json({ error: "Please enter a website address, for example yourbusiness.com." }, { status: 400 });

  const host = target.hostname;
  const checks: Check[] = [];

  try {
    await assertPublic(target);
  } catch (e) {
    if (e instanceof Error && e.message === "notfound") {
      checks.push({
        id: "opens",
        label: "The website opens",
        status: "fail",
        detail: "This domain name does not lead anywhere. If it is your address, check the spelling and make sure the domain has been renewed.",
      });
      return Response.json({ host, checkedAt: new Date().toISOString(), checks, score: null, state: "down" });
    }
    return Response.json({ error: "That address cannot be checked. Enter a public website address, for example yourbusiness.com." }, { status: 400 });
  }

  // 1. Does it open? Try https first, then plain http.
  let page: Awaited<ReturnType<typeof get>> | null = null;
  let httpsError = false;
  try {
    page = await get(new URL(`https://${host}/`));
  } catch {
    httpsError = true;
    try {
      page = await get(new URL(`http://${host}/`));
    } catch {
      page = null;
    }
  }

  if (!page || page.status >= 400) {
    const blocked = page && (page.status === 401 || page.status === 403 || page.status === 429);
    checks.push({
      id: "opens",
      label: "The website opens",
      status: blocked ? "warn" : "fail",
      detail: blocked
        ? `The site answered with code ${page!.status}, which usually means it blocks automatic checks. Open it on your phone to confirm it works.`
        : page
          ? `The site answered with error code ${page.status}. Visitors who tap your link may see an error page.`
          : "We could not open the site over https or http. Check that the domain is renewed and the address is spelled as on your listings.",
    });
    return Response.json({ host, checkedAt: new Date().toISOString(), checks, score: null, state: blocked ? "blocked" : "down" });
  }

  const html = page.html;
  const low = html.toLowerCase();
  checks.push({ id: "opens", label: "The website opens", status: "pass", detail: `The home page loaded in about ${(page.ms / 1000).toFixed(1)} seconds from our server.` });

  // 2. https
  const onHttps = page.final.protocol === "https:";
  checks.push({
    id: "https",
    label: "Secure connection (https)",
    status: onHttps ? "pass" : "fail",
    detail: onHttps
      ? "The site loads with the padlock."
      : httpsError
        ? "The secure (https) version did not open, so visitors may see a browser warning. Ask your host to fix or renew the security certificate."
        : "The site loads without https, so browsers mark it as not secure.",
  });

  // 3. http redirects to https
  if (onHttps) {
    let redirects = false;
    try {
      const plain = await get(new URL(`http://${host}/`));
      redirects = plain.final.protocol === "https:";
    } catch {
      redirects = false;
    }
    checks.push({
      id: "redirect",
      label: "Old http address forwards to https",
      status: redirects ? "pass" : "warn",
      detail: redirects ? "People who type or tap the old http address still reach the secure site." : "The http address did not forward to the secure site. Old links and listings may show an error or a warning.",
    });
  }

  // 4. phone layout
  const viewport = /<meta[^>]+name=["']?viewport/i.test(html);
  checks.push({
    id: "viewport",
    label: "Set up for phone screens",
    status: viewport ? "pass" : "fail",
    detail: viewport ? "The page has the tag that lets it fit a phone screen." : "The page has no mobile viewport tag, so phones show a tiny desktop page that visitors must zoom.",
  });

  // 5. contact
  const hasForm = low.includes("<form");
  const hasMail = low.includes("mailto:");
  const hasTel = low.includes("tel:");
  const contactOk = hasForm || hasMail || hasTel;
  const found = [hasForm && "a form", hasMail && "an email link", hasTel && "a tap-to-call link"].filter(Boolean).join(", ");
  checks.push({
    id: "contact",
    label: "An easy way to get in touch on the home page",
    status: contactOk ? "pass" : "fail",
    detail: contactOk ? `Found on the home page: ${found}.` : "We found no form, no email link and no tap-to-call link on the home page. Visitors have to go looking for a way to reach you.",
  });

  // 6. booking or schedule
  const booking = ["book now", "booking", "schedule", "timetable", "appointment", "reserve", "calendly", "mindbody", "acuity", "vagaro", "opening hours", "opening times"].some((k) => low.includes(k));
  checks.push({
    id: "booking",
    label: "Booking, hours or schedule mentioned on the home page",
    status: booking ? "pass" : "warn",
    detail: booking ? "The home page mentions booking, hours or a schedule." : "We found no booking button and no mention of hours or a schedule. If customers book or visit at set times, say so on the home page.",
  });

  // 7. title and description for search results
  const title = (html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] ?? "").trim();
  const desc = /<meta[^>]+name=["']description["'][^>]*content=["'][^"']{20,}/i.test(html) || /<meta[^>]+content=["'][^"']{20,}["'][^>]*name=["']description["']/i.test(html);
  checks.push({
    id: "search",
    label: "Title and description for search results",
    status: title && desc ? "pass" : "warn",
    detail: title && desc ? "The page has a title and a description for Google to show." : !title ? "The page has no title, so search results cannot show a clear name for it." : "The page has no description, so Google picks its own text for the search result.",
  });

  // 8. copyright year
  const years = [...low.matchAll(/(?:©|&copy;|copyright)[^<]{0,40}?(20[0-4]\d)/g)].map((m) => Number(m[1]));
  if (years.length > 0) {
    const y = Math.max(...years);
    const thisYear = new Date().getFullYear();
    checks.push({
      id: "year",
      label: "Footer year is current",
      status: y >= thisYear - 1 ? "pass" : "warn",
      detail: y >= thisYear - 1 ? `The footer shows ${y}.` : `The footer still shows ${y}. An old year makes visitors wonder if the business is still open.`,
    });
  }

  const passed = checks.filter((c) => c.status === "pass").length;
  return Response.json({ host, checkedAt: new Date().toISOString(), checks, score: { passed, total: checks.length }, state: "ok" });
}
