"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { WEB_PLANS, ADDON_PRICES } from "@/content/pricing";
import { getWhatsAppUrl } from "@/content/site";
import RollingNumber from "@/components/ui/RollingNumber";
import css from "./calculator.module.css";

const INCLUDED_PAGES: Record<string, number> = { starter: 5, business: 10, premium: 15 };
const MAX_PAGES_FOR: Record<string, number> = { starter: 10, business: 20 };

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

type Line = { label: string; amount: number };

export default function Calculator() {
  const [redesign, setRedesign] = useState(false);
  const [pages, setPages] = useState(5);
  const [customDesign, setCustomDesign] = useState(false);
  const [adminPanel, setAdminPanel] = useState(false);
  const [store, setStore] = useState(false);
  const [content, setContent] = useState(false);
  const [logo, setLogo] = useState(false);
  const [domain, setDomain] = useState(true);
  const [mailboxes, setMailboxes] = useState(0);
  const [aiSearch, setAiSearch] = useState(false);
  const [express, setExpress] = useState(false);
  const [maintenance, setMaintenance] = useState(false);

  const result = useMemo(() => {
    let planId = store ? "premium" : customDesign || adminPanel ? "business" : "starter";
    if (planId === "starter" && pages > MAX_PAGES_FOR.starter) planId = "business";
    if (planId === "business" && pages > MAX_PAGES_FOR.business) planId = "premium";
    const plan = WEB_PLANS.find((p) => p.id === planId)!;

    const extraPages = Math.max(0, pages - INCLUDED_PAGES[planId]);
    const lines: Line[] = [{ label: `${plan.name} website package`, amount: plan.priceAmount }];
    if (extraPages > 0) {
      lines.push({ label: `${extraPages} extra page${extraPages > 1 ? "s" : ""} × ${usd(ADDON_PRICES.extraPage)}`, amount: extraPages * ADDON_PRICES.extraPage });
    }
    const build = lines.reduce((s, l) => s + l.amount, 0);
    if (express) lines.push({ label: "Express delivery (+30% of build)", amount: build * ADDON_PRICES.expressMultiplier });
    if (content) {
      lines.push({
        label: `Content writing (home page + ${pages - 1} page${pages - 1 === 1 ? "" : "s"})`,
        amount: ADDON_PRICES.contentHomePage + (pages - 1) * ADDON_PRICES.contentStandardPage,
      });
    }
    if (logo) lines.push({ label: "Basic logo", amount: ADDON_PRICES.logo });
    if (domain) lines.push({ label: "Domain + hosting (first year)", amount: ADDON_PRICES.domainHosting });
    if (mailboxes > 0) {
      lines.push({ label: `Business email, ${mailboxes} mailbox${mailboxes > 1 ? "es" : ""} (first year)`, amount: mailboxes * ADDON_PRICES.emailPerMailboxYear });
    }
    if (aiSearch) lines.push({ label: "AI Search Setup", amount: ADDON_PRICES.aiSearchSetup });

    const total = lines.reduce((s, l) => s + l.amount, 0);
    const upgraded =
      (planId === "business" && !customDesign && !adminPanel && !store) ||
      (planId === "premium" && !store);
    return { plan, lines, total, upgraded };
  }, [pages, customDesign, adminPanel, store, content, logo, domain, mailboxes, aiSearch, express]);

  const summary = [
    `Hi TechIITFly, I used your website cost calculator.`,
    redesign ? `Project: redesign or rebuild of an existing website.` : `Project: new website.`,
    `Package: ${result.plan.name}, ${pages} pages.`,
    ...result.lines.slice(1).map((l) => `- ${l.label}`),
    maintenance ? `- Maintenance plan` : "",
    `Estimate: from ${usd(result.total)}. Can we discuss a fixed quote?`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className={css.wrap}>
      <form className={css.form} onSubmit={(e) => e.preventDefault()} aria-label="Website cost calculator">
        <fieldset className={css.group}>
          <legend>1. New website or redesign?</legend>
          <label className={css.row}>
            <span>
              <strong>New website</strong>
              <small>You do not have a website yet, or you are starting again</small>
            </span>
            <input type="radio" name="projectType" checked={!redesign} onChange={() => setRedesign(false)} className={css.checkbox} />
          </label>
          <label className={css.row}>
            <span>
              <strong>Redesign or rebuild</strong>
              <small>Replace an existing website with a new design and code</small>
            </span>
            <input type="radio" name="projectType" checked={redesign} onChange={() => setRedesign(true)} className={css.checkbox} />
          </label>
          {redesign && (
            <p className={css.hint}>A redesign is priced like a new build. If we can reuse your current text and photos, leave content writing off below.</p>
          )}
        </fieldset>

        <fieldset className={css.group}>
          <legend>2. How many pages?</legend>
          <div className={css.pagesRow}>
            <input
              type="range"
              min={1}
              max={30}
              value={pages}
              onChange={(e) => setPages(Number(e.target.value))}
              aria-label="Number of pages"
            />
            <output className={css.pagesOut}>{pages} page{pages > 1 ? "s" : ""}</output>
          </div>
          <p className={css.hint}>Typical small business site: Home, About, Services, Contact and a few service pages.</p>
        </fieldset>

        <fieldset className={css.group}>
          <legend>3. Design and features</legend>
          <Check checked={customDesign} onChange={setCustomDesign} label="Custom design" hint="A unique design instead of a template" />
          <Check checked={adminPanel} onChange={setAdminPanel} label="Admin panel" hint="Edit text, prices or blog posts yourself" />
          <Check checked={store} onChange={setStore} label="Online store, payments or bookings" hint="Sell products, take payments or bookings online" />
        </fieldset>

        <fieldset className={css.group}>
          <legend>4. Extras</legend>
          <Check checked={content} onChange={setContent} label="We write the content" hint={`${usd(ADDON_PRICES.contentHomePage)} home page, ${usd(ADDON_PRICES.contentStandardPage)} per other page`} />
          <Check checked={logo} onChange={setLogo} label="Basic logo" hint={`${usd(ADDON_PRICES.logo)}, 2 concepts, 1 revision`} />
          <Check checked={domain} onChange={setDomain} label="Domain + hosting for 1 year" hint={`${usd(ADDON_PRICES.domainHosting)} for the first year`} />
          <label className={css.row}>
            <span>
              <strong>Business email mailboxes</strong>
              <small>{usd(ADDON_PRICES.emailPerMailboxYear)} per mailbox per year</small>
            </span>
            <select value={mailboxes} onChange={(e) => setMailboxes(Number(e.target.value))} className={css.select}>
              {Array.from({ length: 11 }, (_, i) => (
                <option key={i} value={i}>{i}</option>
              ))}
            </select>
          </label>
          <Check checked={aiSearch} onChange={setAiSearch} label="AI Search Setup" hint="Help ChatGPT, Gemini and other AI search tools understand your site" />
          <Check checked={express} onChange={setExpress} label="Express delivery" hint="+30% of the build price for a faster timeline" />
          <Check checked={maintenance} onChange={setMaintenance} label="Monthly maintenance" hint={`${usd(ADDON_PRICES.maintenancePerMonth)} per month, after launch`} />
        </fieldset>
      </form>

      <aside className={css.result} aria-live="polite">
        <p className={css.kicker}>{redesign ? "Your redesign estimate" : "Your estimate"}</p>
        <p className={css.total}>
          <span className={css.from}>from</span> <RollingNumber text={usd(result.total)} />
        </p>
        <p className={css.sub}>one-time{maintenance ? ` + ${usd(ADDON_PRICES.maintenancePerMonth)}/month maintenance` : ""}</p>

        <p className={css.planLine}>
          Recommended: <strong>{result.plan.name}</strong> · {result.plan.timeline}
        </p>
        {result.upgraded && (
          <p className={css.note}>We moved you to {result.plan.name} because of the number of pages.</p>
        )}

        <ul className={css.lines}>
          {result.lines.map((l) => (
            <li key={l.label}>
              <span>{l.label}</span>
              <span>{usd(l.amount)}</span>
            </li>
          ))}
        </ul>

        <a className={css.primary} href={getWhatsAppUrl(summary)} target="_blank" rel="noopener noreferrer">
          Get a fixed quote on WhatsApp
        </a>
        <p className={css.reply}>We reply within 24 hours.</p>
        <Link className={css.secondary} href="/contact">
          Or send us your details
        </Link>
        <p className={css.small}>
          Estimate in USD based on our <Link href="/pricing">published prices</Link>. You get a fixed written quote after a free call, before any work starts. An{" "}
          <Link href="/ai-chatbot-development">AI chatbot</Link> is scoped and priced separately.
        </p>
      </aside>
    </div>
  );
}

function Check({ checked, onChange, label, hint }: { checked: boolean; onChange: (v: boolean) => void; label: string; hint: string }) {
  return (
    <label className={css.row}>
      <span>
        <strong>{label}</strong>
        <small>{hint}</small>
      </span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className={css.checkbox} />
    </label>
  );
}
