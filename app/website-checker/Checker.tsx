"use client";

import { useState } from "react";
import Link from "next/link";
import { getWhatsAppUrl } from "@/content/site";
import css from "./checker.module.css";

type Check = { id: string; label: string; status: "pass" | "warn" | "fail"; detail: string };
type Result = { host: string; checkedAt: string; checks: Check[]; score: { passed: number; total: number } | null; state: "ok" | "down" | "blocked" };

const TAG: Record<Check["status"], string> = { pass: "OK", warn: "Check", fail: "Fix" };

export default function Checker() {
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/website-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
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
          <button className={css.button} type="submit" disabled={busy}>
            {busy ? "Checking…" : "Check my website"}
          </button>
        </div>
        <p className={css.small}>Free, no sign-up. We check the home page only and do not save the address you enter. A check takes up to 20 seconds.</p>
      </form>

      <div aria-live="polite">
        {error && <p className={css.error}>{error}</p>}

        {result && (
          <>
            <p className={css.score}>
              {result.score
                ? `${result.host}: ${result.score.passed} of ${result.score.total} checks passed`
                : result.state === "blocked"
                  ? `${result.host}: this site blocks automatic checks`
                  : `${result.host}: the site did not open`}
            </p>
            <ul className={css.list}>
              {result.checks.map((c) => (
                <li key={c.id}>
                  <span className={`${css.tag} ${css[c.status]}`}>{TAG[c.status]}</span>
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
          </>
        )}
      </div>
    </div>
  );
}
