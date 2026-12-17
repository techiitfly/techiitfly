"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getWhatsAppUrl } from "@/content/site";
import CheckDraw from "@/components/ui/CheckDraw";
import css from "./checker.module.css";

type Check = { id: string; label: string; status: "pass" | "warn" | "fail"; detail: string };
type Result = { host: string; checkedAt: string; checks: Check[]; score: { passed: number; total: number } | null; state: "ok" | "down" | "blocked" };

const TAG: Record<Check["status"], string> = { pass: "OK", warn: "Check", fail: "Fix" };
const SKELETON_ROWS = 7;

// What the button says while a check runs. All true at any moment: the slow part is waiting for the site to answer.
function stepLabel(seconds: number) {
  if (seconds < 3) return "Opening your home page…";
  if (seconds < 9) return "Reading the page…";
  return "Waiting for your site to answer…";
}

export default function Checker() {
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [progress, setProgress] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const started = useRef(0);
  const sharedRun = useRef(false);

  // Button fills while the check runs: fast at first, then slower, never "done" until the answer arrives.
  useEffect(() => {
    if (!busy) return;
    started.current = Date.now();
    setProgress(4);
    setSeconds(0);
    const id = window.setInterval(() => {
      setProgress((p) => p + (92 - p) * 0.04);
      setSeconds((Date.now() - started.current) / 1000);
    }, 200);
    return () => window.clearInterval(id);
  }, [busy]);

  // A shared link like /website-checker?url=example.com fills the box and runs the check once.
  useEffect(() => {
    const shared = new URLSearchParams(window.location.search).get("url")?.trim();
    if (sharedRun.current) return;
    sharedRun.current = true;
    if (!shared || shared.length > 200 || !/^(https?:\/\/)?[a-z0-9.-]+\.[a-z]{2,}(\/\S*)?$/i.test(shared)) return;
    setUrl(shared);
    void check(shared);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    await check(url);
  }

  async function check(target: string) {
    if (busy) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/website-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: target }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Something went wrong. Please try again.");
      else setResult(data as Result);
    } catch {
      setError("We could not run the check just now. Please try again in a minute.");
    } finally {
      setBusy(false);
    }
  }

  const toFix = result ? result.checks.filter((c) => c.status !== "pass").length : 0;
  const waText = result
    ? `Hi TechIITFly, I ran your website checker on ${result.host}${result.score ? ` (${result.score.passed} of ${result.score.total} checks passed)` : result.state === "blocked" ? " (it blocks automatic checks)" : " (the site did not open)"}. Can you take a look?`
    : undefined;

  return (
    <div className={css.box}>
      <form onSubmit={run}>
        <label className={css.label} htmlFor="site-address">Your website address</label>
        <div className={css.formRow}>
          <input
            id="site-address"
            className={css.input}
            type="text"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="yourbusiness.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            maxLength={200}
          />
          <button className={css.button} type="submit" disabled={busy} aria-busy={busy}>
            {busy && <span className={css.fill} style={{ transform: `scaleX(${progress / 100})` }} aria-hidden="true" />}
            <span className={css.buttonLabel}>{busy ? stepLabel(seconds) : "Check my website"}</span>
          </button>
        </div>
        <p className={css.small}>Free, no sign-up. We check the home page only and do not save the address you enter. A check takes up to 20 seconds.</p>
      </form>

      <div aria-live="polite">
        {error && <p className={css.error}>{error}</p>}

        {busy && (
          <ul className={`${css.list} ${css.skeleton}`} aria-hidden="true">
            {Array.from({ length: SKELETON_ROWS }, (_, i) => (
              <li key={i} style={{ ["--i" as string]: i }}>
                <span className={css.skTag} />
                <div className={css.item}>
                  <span className={css.skLine} />
                  <span className={`${css.skLine} ${css.skShort}`} />
                </div>
              </li>
            ))}
          </ul>
        )}

        {result && (
          <>
            <p className={css.score}>
              {result.score
                ? `${result.host}: ${result.score.passed} of ${result.score.total} checks passed`
                : result.state === "blocked"
                  ? `${result.host}: this site blocks automatic checks`
                  : `${result.host}: the site did not open`}
            </p>
            <ul className={`${css.list} ${css.reveal}`}>
              {result.checks.map((c, i) => (
                <li key={c.id} style={{ ["--i" as string]: i }}>
                  <span className={`${css.tag} ${css[c.status]}`}>
                    {c.status === "pass" && <CheckDraw size={13} className={css.tick} />}
                    {TAG[c.status]}
                  </span>
                  <div className={css.item}>
                    <strong>{c.label}</strong>
                    <span>{c.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p style={{ margin: "0 0 16px" }}>
              {toFix === 0
                ? "The basics look good. A person can still spot things a script cannot, such as unclear text or a confusing menu."
                : `${toFix} point${toFix > 1 ? "s" : ""} to look at. This is an automatic check, so open your site on your phone to confirm each one.`}
            </p>
            <div className={css.actions}>
              <a className={css.primary} href={getWhatsAppUrl(waText)} target="_blank" rel="noopener noreferrer">Ask us to take a look (free)</a>
              <Link className={css.secondary} href="/contact">Contact page</Link>
            </div>
            <p className={css.small}>We reply within 24 hours and tell you honestly what we see.</p>
          </>
        )}
      </div>
    </div>
  );
}
