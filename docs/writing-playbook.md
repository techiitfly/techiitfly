# TechIITFly writing playbook (articles and posts)

Written 18 December 2026, after Aditya asked for better topic choice, human language, wider keyword and FAQ coverage, and more authenticity in our writing.

**Who follows this:**
- every chat or cloud task that writes a TechIITFly blog article, LinkedIn post, Quora answer or Medium story;
- anyone who updates an existing article.

**Where it comes from:** Google's own guidance.
- [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)

**What Google says, in short:**
- It rewards content made to help people.
- Content made to rank is not rewarded.
- It looks for first-hand experience and clear authorship.
- It treats mass-produced AI pages that add nothing new as spam ("scaled content abuse").
- It asks that AI-assisted text be fact-checked before it goes live.
- It has no preferred word count.

---

## 1. Choosing a topic

Score every candidate from 1 to 5 on each line. Write only if the total is **16 or more out of 25**, with **Experience at 3 or more**. If nothing qualifies, skip the slot and say so in the report. One strong article beats three thin ones.

| Test | 5 means | 1 means |
|---|---|---|
| **Demand evidence** | Our own Search Console already shows impressions for this question | No signal anywhere |
| | A Google autocomplete suggestion (US or UK) matches it | |
| **Buyer fit** | The searcher is a US, UK or European small business owner who could hire us | Students, developers, job seekers, agencies |
| **Experience** | We can add something only we have: our own data, our build, a demo, a real client fact or a worked example with our real prices | We could only summarise other websites |
| **Gap** | No page on our site answers it | An existing post already covers it: **update that post instead**, so two of our pages don't compete for the same search |
| **Path to a service** | It leads naturally to a website, redesign, maintenance or chatbot page | No link to anything we sell |

Prefer full questions ("does my small business need a website") to broad words ("website design"). A new site can rank for questions long before it ranks for broad terms.

---

## 2. Keyword research (free tools only)

1. **Search Console:** use OpenSEO `get_search_console_performance`, project `3af78a3d-acb3-40f3-8453-586ea54d3cc3`. It costs no credits.
   - Look for queries we already appear for, especially outside India.
   - Treat these as the strongest signal.
2. **Google autocomplete:** run `scripts/google-suggest.sh -g us "<phrase>"`, then again with `-g gb`.
   - Run it for the main phrase.
   - Run it for question forms of the phrase: how, what, why, can, does, is, should, vs, cost, for (industry).
   - Run it once more with "2026" added. The results show which year-based searches people really make; write them with 2027.
3. **What already ranks:** search the main phrase and skim the top results.
   - Note what they all cover, which you need too.
   - Note what none of them has. That gap is our angle.
   - Never copy their wording or structure.
4. **Keyword map,** written in your notes before drafting:
   - **Primary phrase (1):** goes in the title, metaTitle, slug, description, first H2 and first 100 words.
   - **Secondary phrases (4–8):** H2 or H3 headings, or a sentence that answers them.
   - **FAQ questions (4–8):** real suggestion wording, each answered in 2–4 sentences that make sense on their own.
   - **Related terms:** platforms, tools, the industry, the place. Use them where they belong naturally.
5. **Coverage rule:**
   - Every phrase you use must be answered, not just mentioned.
   - Never list keywords.
   - Use the exact primary phrase at most 2–3 times in the body, beyond the headings.
   - If a phrase reads like a robot typed it, reword it the way a person would say it.

---

## 3. Authenticity (E-E-A-T)

Every article needs **at least two** of these:

- **Our own data.**
  - The 562-site US study: `/blog/small-business-website-check-562-sites`.
  - The UK dentist website check of 18 Dec 2026: `pipeline/research/site-check-uk-dentists-2026-12-18/breakdown.md` in the social pack.
  - Our own Search Console numbers.
- **Our build experience.** The 45-day chatbot build, the demos, how we set up a site, a real decision we made and why.
- **Real client facts.** Only from `content/testimonials.ts` (quoted word for word) and `app/work/`. Never invent a client, result or quote.
- **A worked example with our real prices** from `content/pricing.ts`. Website prices are always "from"; never give a chatbot price.
- **Evidence,** such as a screenshot, a demo video, or a table from our own check.

**Also:**
- **Byline.** The author must be a real founder listed in `BLOG_AUTHORS` (`lib/schema.ts`). Never a made-up name, title or photo.
- **Voice.** Write in the author's first person where it fits naturally, for example "When we checked 562 websites…" or "On our own site we…".
- **Sources.** Link the primary source for any outside fact: Google's own help pages, the platform's help centre or the law itself. Never link a blog that only repeats it.
- **Honesty.** Say when something is not worth it for the reader, when a cheaper option is fine, and when we don't know.
- **Dates.** Change `updated` only when the content really changed. Never change it just to look fresh.

---

## 4. Write like a person

Picture Aditya explaining it to a shop owner over a cup of tea.

**Do:**
- Give the answer in the first 2–3 sentences, then explain it.
- Use short sentences and everyday words. Contractions are fine (don't, it's, you'll). Speak to the reader as "you".
- Vary the rhythm: a long sentence, then a short one. Now and then a one-line paragraph.
- Be specific: a number we checked, a named platform, a real scenario ("a dental practice whose map listing points to a domain that expired"). Label made-up scenarios as examples.
- Give an opinion when it helps, and mark it ("My view:", "What we'd do:").
- Admit trade-offs ("This costs more up front, but…").
- Keep one spelling style per article: US by default, UK for UK-only topics.

**Don't** use these phrases (they make text sound machine-written):
- "in today's digital landscape / world / age", "in the ever-evolving…"
- "delve", "dive deep", "unlock", "unleash", "elevate", "empower", "supercharge"
- "game-changer", "seamless", "robust", "cutting-edge", "leverage", "harness the power"
- "it's important to note", "it's worth noting", "when it comes to"
- "Whether you're a … or a …", "look no further"
- "navigate the complexities", "a testament to", "plays a crucial / pivotal role"
- "In conclusion", "In summary", "Ultimately," as a paragraph opener
- "Moreover", "Furthermore", "Additionally" one after another

**Also avoid:**
- More than 2 em dashes (—) in an article. Use a comma, a colon or a full stop.
- Lists of three adjectives ("fast, secure and scalable") in every paragraph.
- Paragraphs that are all the same length.
- Opening with a rhetorical question.
- Emoji in articles.
- "Businesses of all sizes."

**Read-aloud test:** read the first 3 paragraphs aloud. If any sentence sounds like a brochure, rewrite it.

---

## 5. Article structure

1. **Front matter:** same format as the existing posts.
   - metaTitle of 60 characters or fewer, with the primary phrase first.
   - Description of 160 characters or fewer, stating the answer or the benefit.
   - 4–8 FAQs.
2. **Opening:** 2–3 sentences that answer the question directly.
3. **`## The short version`:** 3–5 bullets.
4. **First H2:** the primary question in natural wording.
5. **Sections:** each answers one secondary question.
   - At least one table or checklist.
   - One section with our first-hand material (data, build, example).
   - One honest "when this is not worth it" or "who doesn't need this" part.
6. **Links:**
   - 4–6 internal links to pages that exist. Check each one.
   - 1–3 outside links to primary sources.
7. **`[Button: …]`:** a short call to action near the end. It renders a WhatsApp button.
8. **`Related:` line:** 3–4 links.

**Length:** whatever the question needs, usually 1,000–1,800 words. Don't pad to reach a number.

---

## 6. Hard fact rules (never break)

- **Company:** TechIITFly is a remote studio that builds websites and AI chatbots for small businesses in the US, UK, Europe and India. The brand is always written "TechIITFly".
- **Website prices:** only with "from":
  - Starter from $499: up to 5 pages, about 7 days.
  - Business from $999: up to 10 pages, custom design, admin panel.
  - Premium from $1,999: store, bookings or payments.
  - Every project gets a fixed written quote after a free call.
- **Chatbots:** never a chatbot price or price range.
- **No invention:** no invented clients, case studies, statistics, surveys or percentages. Numbers come only from our own checks, our own Search Console, or a linked primary source.
- **Market prices:** never state what other companies charge.
- **Competitors:** never name or criticise them. Neutral mentions of platforms (WordPress, Wix, Shopify, Squarespace) are fine.
- **Advice:** no medical, legal or financial advice. For legal topics (privacy policy, accessibility), explain in general terms and say it is not legal advice.

---

## 7. Check before publishing

- Every number matches its source file or link. Check twice.
- Every internal link opens (the target exists in `app/` or `content/blog/`).
- Prices: website prices only with "from", no chatbot price.
- The title, metaTitle, description and FAQ answers are correct and not exaggerated.
- Search the draft for the banned phrases in section 4 and fix any you find.
- The article meets the two authenticity points from section 3.
- `npm run build` passes, and the page shows the FAQ section and the author box.

---

## 8. Posts (LinkedIn, Quora, Medium)

The voice rules in section 4 apply here too.

- **LinkedIn:**
  - Open with a real customer question or a common mistake.
  - Give 3–6 practical points, one takeaway, then a genuine question to readers.
  - Put the link inside the post and use 3–5 hashtags.
  - Teaching posts can say "we" and describe our build honestly.
- **Quora:**
  - Start with "Disclosure: I co-founded TechIITFly, a studio that builds websites and AI chatbots."
  - Answer the question itself first, and add at most 2 links at the end.
- **Medium:** fresh wording (no copied paragraphs), a canonical link to the article, and the author line at the end.
- **Never post:**
  - invented results;
  - "DM me" spam;
  - the same text on two platforms.
