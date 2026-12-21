# Blog topic queue for the cloud blog task: 30 niche × question topics (Jan 2027)

Written 22 Dec 2026 (IST). Built for the Mon/Wed/Fri cloud blog task. Nothing in the repo, the branches or the scheduled task was changed.

**Why this list:** Search Console (21 Nov – 18 Dec 2026) shows our broad pages ranking at position 70–90, while narrow niche questions already reach page 1. Examples: "what should the homepage for a tutoring business include?" at 4.1, "how to sync ai voice with databases?" at 7.8, "best live chat tool for a yoga studio" at 8.4. So every topic below is one niche plus one question, has a real Google autocomplete string, and has a small business owner as the searcher.

**How it was built:**
- Rules: `docs/writing-playbook.md`, section 1. Every topic scores 16+ out of 25 with Experience 3+. The score is in the "why" column as D/B/E/G/P: Demand, Buyer fit, Experience, Gap, Path.
- Autocomplete: `pipeline/seo/google-suggest.sh`, 22 Dec 2026, about 1 call per second. **286 calls** (251 US, 35 UK). No refusals or captcha pages. The raw results are in the appendix at the bottom.
- Skipped because they already exist: everything in `content/blog/` on origin/main (40 posts), the two `blog/*` review branches, and the 9 topics queued in the cloud task. Two of those queued topics (website-maintenance-plan-template and web-design-trends-2027) are already merged on main.
- Search Console re-check (OpenSEO, free): no new niche queries beyond the three above. Only one extra signal, "create tutoring website" (position 28), which is used in rank 7.

## The queue (ranked)

| Rank | Slug | Working H1 | Primary query (exact autocomplete string) | Related autocomplete strings for FAQs | Why it can rank (one line) | Internal link target | Our data that can be used |
|---|---|---|---|---|---|---|---|
| 1 | hair-salon-website-examples | Hair Salon Website Examples and Ideas: What We Learned Checking 451 Salon Home Pages | hair salon website examples | hair salon website ideas; beauty salon website examples; hair stylist website examples; best website builder for beauty salon; hairdresser website examples (UK) | Examples-intent query, low competition, and nobody else has 1,397 salon sites checked (D4 B5 E5 G5 P5 = 24) | /websites-for-salons (until it's live: /blog/us-salon-website-check-1397-sites) | US salon study, "Hair salons" row: 574 checked, 81 (14%) not working, 451 analysed, 253 (56%) no tel: link, 307 (68%) no prices, 404 (90%) no chat. Platform split by type can be computed (see notes) |
| 2 | nail-salon-website-examples | Nail Salon Website Examples and Ideas: What 130 Nail Salon Home Pages Get Right and Miss | nail salon website examples | nail salon website ideas; nail salon website design; nail salon online booking system; best booking system for nail salon; best booking app for nail techs | Weak SERP (templates, Pinterest), and our nail-salon subset is unique (D4 B5 E5 G5 P5 = 24) | /websites-for-salons | Salon study "Nail salons" row: 197 checked, 45 (23%) not working, 130 analysed, 60 (46%) no form and no email link, 36 (28%) no online booking, 122 (94%) no chat |
| 3 | best-ai-chatbot-for-gym | Best AI Chatbot for a Gym? How to Choose One That Answers Real Member Questions | best ai chatbot for gym | ai chatbot for fitness; gym ai chatbot; ai bot for gym; best ai chat for gym | Same shape as "best live chat tool for a yoga studio", which already ranks 8.4. US and UK both suggest it (D4 B4 E4 G5 P5 = 22) | /websites-for-gyms (+ /ai-chatbot-development) | Portland: 306 of 322 (95%) home pages had no chat widget (gyms alone, 20 analysed, are too small to quote). Our chatbot builds: YogaGarhi voice demo and the 45-day build series. No chatbot prices |
| 4 | online-dental-appointment-booking-system | Online Dental Appointment Booking System: Does Your Practice Website Need One? | online dental appointment booking system | online dental appointment system; dental clinic online appointment system; dental office online booking; dental clinic booking website; dentist booking online | Owner-side question with UK and US data nobody else has. The checklist post only touches booking briefly (D4 B4 E5 G4 P5 = 22) | /websites-for-dentists | UK 636 study: 245 of 557 (44%) no online-booking words or tool, 498 (89%) no chat. Portland dentists: 36 of 55 (65%) no booking words |
| 5 | barber-shop-website-examples | Barber Shop Website Examples and Ideas: What 136 Barbershop Home Pages Show | barber shop website examples | barbershop website ideas; best website builder for barbers; do barbers have websites; barber shop booking online; barber website examples (UK) | Strong demand ("barber shop website" has 10 suggestions) and a weak, template-heavy SERP (D4 B5 E5 G5 P5 = 24) | /websites-for-salons | Salon study "Barbershops" row: 180 checked, 25 (14%) not working, 136 analysed, 68 (50%) no form and no email link, 74 (54%) no tel: link, 125 (92%) no chat |
| 6 | should-you-list-prices-on-your-website | Should You List Prices on Your Website? What 1,050 Salon Sites Do (2027) | should i list my prices on my website | should i include pricing on my website; should you put your prices on your website; should i put prices on my website; prices for hair salons near me (shows customers search for prices) | Real US and UK question. Our salon numbers turn an opinion post into evidence, and we publish our own "from" prices (D4 B5 E5 G5 P4 = 23) | /websites-for-salons (+ /pricing as our own example) | Salon study: 606 of 1050 (58%) no prices or price-menu link, 750 (71%) no $ amount, 464 of 815 (57%) booking-enabled home pages show no prices. Per type: hair 68%, nail 58%, barber 49%, other beauty 47% |
| 7 | best-website-builder-for-tutoring-business | Best Website Builder for a Tutoring Business: Builder, Marketplace or Your Own Site? | best website builder for tutoring business | best website for tutoring business; website for tutoring business; tutor booking website; create tutoring website; best website builder for teachers | Tutoring is our best-ranking niche (position 4). Search Console already shows "create tutoring website" at 28 (D5 B4 E4 G4 P5 = 22) | /websites-for-coaching-classes | Mathsy, a real client (online maths and science tuition): testimonial in content/testimonials.ts, quote word for word. 562 study "Music, tutoring, language" row: 70 listings, 61 analysed, 21 (34%) no form and no email link, 27 (44%) no booking or schedule words |
| 8 | best-booking-system-for-hair-salon | Best Booking System for a Hair Salon? What 1,050 Salon Websites Actually Use | best booking system for hair salon | best online booking system for hair salon; best booking system for beauty salon; best booking app for hair stylist; hair salon online booking system; beauty salon online booking system | Vendor lists dominate this SERP, but none of them shows real usage counts. Ours does (D4 B5 E5 G5 P5 = 24; harder SERP, so placed lower) | /websites-for-salons | Salon study booking-tool table: 412 of 1050 (39%) load a known tool; Vagaro 87, Square Appointments 66, Phorest 27. 59 of 1494 map links go straight to a booking-app page. Hair-salon-only split can be computed (see notes). Never state the tools' prices |
| 9 | best-website-builder-for-yoga-studio | Best Website Builder for a Yoga Studio: What We Learned Building Two Yoga Sites | best website builder for yoga studio | website for yoga classes; best website builder for yoga teachers; yoga studio website design; best yoga studio websites; best booking app for yoga studio | Yoga already ranks for us (checklist at 6–7, chatbot at 8.4). This is a new intent (which platform), backed by real builds (D3 B5 E5 G4 P5 = 22) | /websites-for-yoga-schools | Real builds YogicPath and YogaGarhi (app/work). 562 study "Yoga and pilates" row: 223 listings, 26 (12%) did not open, 58 of 172 (34%) no form and no email link. Platform split from the `gen` field (see notes) |
| 10 | what-happens-when-your-domain-name-expires | What Happens When Your Domain Name Expires? Old Salon Domains Now Showing Gambling Spam | what happens when your domain name expires | what happens to a website when the domain name expires; what happens if you let your domain name expire; what to do when a domain expires; what happens after a domain expires; does my domain name expire | Registrar help pages own the head term, but our "old business domain now shows spam" finding is first-hand and gets links (D4 B4 E5 G5 P4 = 22) | /website-maintenance-services (+ /website-checker) | Salon study: 116 addresses no longer resolve (102 NXDOMAIN), 30 parked or for sale, 17 old salon domains now show gambling or other spam. Portland: 71 no longer resolve, 15 parked, 11 spam. Never name or link those domains |
| 11 | esthetician-website-examples | Esthetician Website Examples and Ideas: What Skin, Lash and Brow Studio Sites Miss | esthetician website examples | esthetician website ideas; esthetician website builder; esthetician website design; lash tech booking website | Solo beauty owners, low-competition examples SERP, and our "other beauty" group fits it (D4 B5 E4 G5 P5 = 23) | /websites-for-salons | Salon study "Other beauty (skin, lashes, brows, waxing, spa)" row: 446 checked, 82 (18%) not working, 333 analysed, 167 (50%) no tel: link, 157 (47%) no prices, 265 (80%) no chat |
| 12 | best-website-builder-for-dance-studios | Best Website Builder for a Dance Studio: What Real Dance School Sites Run On | best website builder for dance studios | dance studio website builder; dance studio website design; dance studio website ideas; dance studio website inspiration; dance school website design (UK) | New intent next to our dance checklist. The platform data is ours alone (D3 B5 E4 G4 P5 = 21) | /websites-for-dance-studios | 562 study "Dance" row: 146 listings, 16 (11%) did not open, 54 of 124 (44%) no form and no email link, 37 (30%) no booking words. Platform split from `gen` (see notes) |
| 13 | music-school-website-examples | Music School Website Examples: What Parents and Adult Learners Look For | music school website examples | music teacher website examples; piano teacher website examples; music academy website; music lessons website; best website builder for music teachers | Good US and UK demand (piano teacher strings too), weak SERP, and we have no music page yet (D4 B4 E4 G5 P3 = 20) | /websites-for-coaching-classes (closest; see landing-page list) | 562 study "Music, tutoring, language" row (above). The raw data has 51 music_school rows with platform info |
| 14 | best-pilates-studio-websites | Best Pilates Studio Websites: 10 Things They Show Before a First Class | best pilates studio websites | pilates studio website design; best website builder for pilates studio; best booking system for pilates studio; pilates class website | US and UK both suggest it, and the SERP is thin. Yoga authority carries over (D4 B5 E3 G5 P5 = 22) | /websites-for-yoga-schools | 562 study "Yoga and pilates" row only (pilates alone is about 20 sites, too small to quote) |
| 15 | dental-website-cost | Dental Website Cost in 2027: What Drives the Price for a US or UK Practice | dental website cost | dental website design cost; best website builder for dental office; best website design for dental clinic; dental website examples | Niche cost query (US and UK), unlike the broad cost terms stuck at 70–90. Keep the Pune post India-only and cross-link (D4 B5 E4 G3 P5 = 21) | /website-cost-calculator (+ /websites-for-dentists) | Our "from" prices (Starter $499, Business $999, Premium $1,999 for bookings or payments). UK 636 study for what practices often miss. No market prices |
| 16 | add-click-to-call-button-to-website | How to Add a Click-to-Call Button to Your Website (Half of Salon Sites Don't Have One) | how to add a click to call button on website | how to make phone number link on website; make phone number clickable; can you hyperlink a phone number | A simple how-to with a data hook. It sends owners to the free checker (D4 B3 E5 G5 P4 = 21) | /website-checker | Salon study: 544 of 1050 (52%) no tel: link (iPhone caveat in the breakdown). Portland: 147 of 322 (46%). UK dentists: 126 of 557 (23%) |
| 17 | best-booking-system-for-barbers | Best Booking System for Barbers? What 136 Barbershop Websites Use | best booking system for barbers | best appointment app for barbers; best booking software for barbers; best free booking app for barbers; is there an app for barbers | Many US and UK variants (high demand). The SERP is crowded, but no one has usage data (D4 B5 E4 G5 P5 = 23; harder SERP) | /websites-for-salons | Barbershops row: 34 of 136 (25%) no online booking. Booking tools per barbershop can be computed (see notes). Never state app prices |
| 18 | best-veterinary-clinic-websites | Best Veterinary Clinic Websites: What Pet Owners Need on the First Screen | best veterinary clinic websites | veterinary practice website; veterinary hospital website; vet clinic online booking; pet clinic website; veterinary clinic website design | Weak SERP, owner buyer, and a niche where we have no page yet (D3 B5 E3 G5 P3 = 19) | /website-checker | Portland "Vets" row: 41 websites, 6 (15%) not working, 31 analysed, 3 (10%) no tel: link, 13 (42%) no booking words, 30 (97%) no chat. Small group: quote with the caveat |
| 19 | physical-therapy-website-examples | Physical Therapy Website Examples: What a Clinic Site Needs to Get Bookings (US and UK) | physical therapy website examples | physiotherapy website examples (UK); physiotherapy website ideas; physical therapy website builder; physical therapy online booking; physiotherapy website uk | US and UK demand with a thin SERP. Covers both spellings (D4 B5 E3 G5 P3 = 20) | /website-checker | Portland "Physio and chiropractic" row: 49 websites, 11 (22%) not working, 29 analysed, 13 (45%) no tel: link, 14 (48%) no booking words. Small group, caveat |
| 20 | change-website-link-on-google-maps | How to Change the Website Link on Google Maps, and the Other Listings You Forgot | how to change website link on google maps | how to change website on google maps; how to update google maps website; how to add website on google maps; how do i update my website on google | Real US and UK question. Our map studies show why it matters. Link Google's own help page (D4 B4 E4 G5 P4 = 21) | /website-checker | Our studies used OpenStreetMap, not Google Maps, so word it carefully. 233 of 1397 (17%) salon links and 124 of 488 (25%) Portland links did not work. Even entries edited 2023–2026: 14% and 16% |
| 21 | how-to-add-booking-to-your-website | How to Add Booking to Your Website: 3 Ways, and What Salons and Studios Use | how to add booking to your website | how to add appointment booking to website; how to add booking system to website; how to add booking calendar to website; how to add booking link to website | High-intent how-to with real usage data. Platform help pages compete, so it sits mid-list (D4 B4 E5 G5 P4 = 22) | /website-cost-calculator (bookings = Premium from $1,999) | Salon: 412 of 1050 (39%) load a booking tool; 59 of 1494 map links point to a booking-app page. Portland: 139 of 322 (43%) no booking words. UK dentists: 44% |
| 22 | med-spa-website-examples | Med Spa Website Examples: What a Medical Spa Site Needs Before Someone Books | med spa website examples | med spa website design; best med spa websites; med spa website builder; best website builder for med spa; ai website chatbot for med spas in miami (signal) | High-value US niche, and examples searches show owner intent. No medical claims (D4 B5 E3 G5 P4 = 21) | /websites-for-salons | Salon study "Other beauty" row (includes spa, skin). No med-spa-only split |
| 23 | chiropractic-website-examples | Chiropractic Website Examples: What New Patients Look For | chiropractic website examples | chiropractic website design; website design for chiropractors; best website builder for chiropractors; chiropractic website builder; chiropractic website hosting | Thin examples SERP (agencies there sell, they don't show). Don't name those agencies (D3 B5 E3 G5 P3 = 19) | /website-cost-calculator | Portland "Physio and chiropractic" row (small, caveat) |
| 24 | personal-trainer-website-examples | Personal Trainer Website Examples: What to Put on a Trainer's Site to Get Booked | personal trainer website examples | personal training website examples; personal training landing page examples; best website builder for personal trainers; best booking system for personal trainers; what apps do personal trainers use | US and UK demand. Solo owners suit Starter from $499 (D4 B4 E3 G5 P4 = 20) | /websites-for-gyms | none (Portland gyms, 20 analysed, too small). Use a worked example with our real "from" prices |
| 25 | daycare-website-examples | Daycare Website Examples: What Parents Check Before They Call | daycare website examples | childcare website examples; daycare website ideas; daycare website builder; best website builder for childcare business; nursery website examples (UK) | US demand plus a UK equivalent (nursery, preschool). Weak SERP (D4 B5 E3 G5 P3 = 20) | /website-cost-calculator | none. Worked example with our "from" prices |
| 26 | cleaning-business-website-cost | Cleaning Business Website Cost (2027): What You Need and What You Can Skip | cleaning business website cost | cleaning business website examples; booking website for cleaning business; best website builder for small cleaning business; cleaning service booking website; cleaning company website examples | Real niche cost string. Good fit for the calculator (D3 B5 E3 G5 P4 = 20) | /website-cost-calculator | none. Worked example with our "from" prices |
| 27 | massage-therapist-website-examples | Massage Therapist Website Examples: What Gets a First Booking | massage therapist website examples | massage therapy website examples; website builder for massage therapist; booking websites for massage therapists; best booking system for massage therapist; best massage therapist website | US and UK demand, many booking variants (D4 B5 E3 G5 P3 = 20) | /website-cost-calculator | Portland "Hair, beauty and massage" row: 227 websites, 69 (30%) not working, 86 of 149 (58%) no tel: link. Combined group, no massage-only split |
| 28 | landscaping-website-examples | Landscaping Website Examples: What Gets a Lawn Care or Landscaping Quote Request | landscaping website examples | lawn care website examples; landscaping website ideas; best website builder for landscaping business; website for landscaping business | US demand, a home-service owner, and a weak SERP (D4 B5 E3 G5 P3 = 20) | /website-checker | none. Worked example with our "from" prices |
| 29 | dog-grooming-website-examples | Dog Grooming Website Examples: What Pet Owners Look For Before Booking | dog grooming website examples | dog grooming website ideas; dog grooming website builder; best dog grooming websites; dog grooming websites uk | Appears in both US and UK lists. Appointment-based niche, weak SERP (D4 B5 E3 G5 P3 = 20) | /website-cost-calculator | none. Worked example with our "from" prices |
| 30 | restaurant-website-cost | Restaurant Website Cost in 2027: What You Pay For (Menu, Ordering, Reservations) | average restaurant website cost | restaurant website cost; restaurant website design cost; restaurant website development cost; website cost calculator for restaurants; what should a restaurant website have | Real cost strings, and "website cost calculator for restaurants" matches our calculator. The SERP is crowded, so it's last (D4 B4 E3 G5 P4 = 20) | /website-cost-calculator | none. Worked example: Premium from $1,999 for ordering or payments. No market prices |

## Notes for the writer (cloud task)

- **Numbers:** copy every figure from the study's `breakdown.md`, and keep its wording ("website links listed on the public map", "home page only").
- **Unpublished splits:** some numbers exist only in the raw `checked.json`. They are not in any breakdown yet. Add them to that study's `recompute_tables.py` (or a small script) and check twice before quoting.
  - Booking tools and platform per salon type (US salon study, fields `type`, `booking_tools`, `platform`). An unverified first count on 22 Dec:
    - Barbershops: 61 of 136 load a known booking tool (Square Appointments 20, Booksy 11).
    - Hair salons: 197 of 451 (Vagaro 47, Square Appointments 28, Phorest 21). Platforms: Squarespace 135, WordPress 109, Wix 75.
    - Nail salons: 31 of 130.
  - Platform per type in the 562 study (field `gen`, by `kind`: yoga, dance or dancing_school, music_school).
- **Business names:** don't name or link any business from the studies, and especially not the dead, parked or spam domains.
- **"Examples" posts (13 topics):** show patterns from our data plus our own demo or mockup screens.
  - If you link real third-party sites, pick them by hand, say only positive things, never pick from the studies' broken lists, and never suggest they are our clients.
- **Naming other companies:**
  - Website builders and booking apps (Wix, Squarespace, WordPress, Vagaro, Square and so on): neutral mentions only, and never their prices.
  - Chatbot tools are our competitors (rank 3): don't name them. Write "how to choose" criteria instead.
- **Prices:**
  - Website prices only with "from": Starter $499, Business $999, Premium $1,999.
  - No chatbot prices.
  - No market prices ("what agencies charge").
- **Med spa, dental, physical therapy and chiropractic:** no medical advice or outcome claims.
- **Rank 20:** our data comes from OpenStreetMap. Never write that Google Maps links were broken.
- **/websites-for-salons:** it's being built on the `landing/websites-for-salons` branch. Until it's live, link `/blog/us-salon-website-check-1397-sites`. Ranks 1, 2, 5, 6, 8, 11, 17 and 22 point to it.
- **Cross-links to keep pages from competing:**
  - 6 and 16 → the queued why-is-my-website-not-getting-leads.
  - 15 ↔ dental-clinic-website-cost-pune (India only).
  - 9 and 14 ↔ yoga-school-website-checklist.
  - 12 ↔ dance-studio-website-checklist.
  - 7 ↔ tutoring-business-website-checklist and ai-chatbot-for-tutoring-business.
- **Before each post:** re-run autocomplete for its exact title phrase (keyword rule).

## Seeds that returned nothing (US unless marked)

- **"what should a [niche] website include"**: empty for all 21 niches tried. The only exceptions are photographer (→ "what should a photography website include") and cafe/restaurant (→ "what should a restaurant website have").
- **"[niche] website cost"**: empty for hair salon, nail salon, barber shop, spa, med spa, massage therapist, yoga studio, pilates studio, dance studio, martial arts school, personal trainer, physical therapist, chiropractor, vet clinic, music school, daycare and landscaping. Real cost strings exist only for dental, gym ("gym website price"), cleaning business and restaurant.
- **"[niche] booking website"**: empty for yoga studio, pilates studio, dance studio, martial arts school, gym, music school and landscaping.
- **"[niche] chatbot"**: empty for nail salon, barber shop, med spa, massage therapist, yoga studio, pilates studio, martial arts school, physical therapist, chiropractor, vet clinic, music school, daycare, cleaning business, landscaping and photographer.
- **"ai chatbot for [niche]"**: empty for restaurant website, chiropractors, physical therapy, veterinary clinic, cleaning business and real estate website. Also "chatbot for gym website" and "ai receptionist for med spa" (the latter gave only an unrelated suggestion).
- **"do [niche] need a website"**: empty for salons, hair salon, nail salons, massage therapists, yoga studios, dentists, restaurants, cleaning businesses, landscapers, daycares, music teachers and chiropractors. Barbers, personal trainers and photographers returned only licence or other off-topic suggestions.
- **Other empty seeds:** website for martial arts school; martial arts school website examples; website for vet clinic; vet clinic website examples; pilates studio website examples; pilates website examples; dance studio website examples (as a seed; the phrase itself does appear under "dance studio website"); best website builder for personal trainers; best website builder for med spa; best booking software for dance studio; should salons post prices; should i put my prices on my salon website; salon website must haves; expired domain redirecting to spam; photography website cost; how to add a click to call button on website (as a seed; the phrase itself appears under "how to add click to call on website").
- **Off-topic only (no usable string):**
  - website for spa (spam calls, Spain visa), website for gym (workouts), website for restaurant (crossword clues), website for daycare (state violation sites), website for music school (degrees).
  - hair salon chatbot, spa chatbot, dance studio chatbot, cafe chatbot.
  - tutoring website cost (tutor rates), personal trainer booking website.
  - veterinary website examples, music teacher website examples (resume).
- **Martial arts:** no new demand beyond "martial arts academy website" and templates. The existing checklist post covers it, so no martial arts topic is in the queue.
- **UK (gl=gb):** UK suggestions mostly mirror the US ones for the same seed. UK-only wording found: "hairdresser website examples", "physiotherapy website examples" and "physiotherapy website uk", "nursery website examples" and "preschool website examples", "dog grooming websites uk", "tutoring websites uk", "dance school website".

## Niches where we should consider a new landing page

1. **Barbershops:** strong demand ("barber shop website" has 10 suggestions, plus examples, design and booking) and our own subset (180 sites). Make it a clear section of /websites-for-salons, or a separate /websites-for-barbershops.
2. **Music schools and music teachers:** music school website, music academy website, piano teacher website, music lessons website. We have 562-study data (70 listings in the music, tutoring and language group). Right now ranks 13 and 7 have no exact page to link to.
3. **Physical therapy, physiotherapy and chiropractic:** US and UK demand ("physiotherapy website", "physical therapy website builder", "chiropractic website builder"). Portland data, though small. A combined clinic page could also take vets.
4. **Vets:** veterinary clinic website, veterinary practice website, vet clinic online booking. Portland vet data (41 sites).
5. **Daycares and nurseries:** daycare website examples, builder and ideas, and UK nursery/preschool. No data yet.
6. **Cleaning businesses:** cleaning business website examples, cost, builder and booking website. No data yet.
7. **Lower priority:**
   - Personal trainers: could be a section of /websites-for-gyms.
   - Med spas and estheticians: could be a section of /websites-for-salons.
   - Landscaping and lawn care, and dog grooming: demand exists, no data.
   - Restaurants and cafes: crowded SERP; Premium-tier ordering.

To lift the Experience score of the "none" topics (24–30), a small map check like the Portland one could cover daycares, cleaning companies, landscapers and dog groomers in one city.

## Appendix: raw autocomplete results, 22 Dec 2026 (286 calls)

### Pass 1: US, 24 niches × 7 forms (168 calls)
- **hair salon website** (us): hair salon website examples; hair salon website design; hair salon website template; hair salon website templates free; hair salon website ideas; hair salon website song; hair salon website game
- **website for hair salon** (us): prices for hair salons near me; website for beauty salon; hours for hair salon in walmart; prices for hair salon; hours for hair salons near me; prices for hair salon at ulta; hours for hair salon; best website for hair salon; website design for hair salon
- **hair salon website examples** (us): beauty salon website examples; hair stylist website examples; beauty salon website sample; best beauty salon website examples; hair salon website ideas
- **what should a hair salon website include** (us): 
- **hair salon website cost** (us): 
- **hair salon booking website** (us): beauty salon booking website; hair stylist booking website; hair salon appointment website; hair salon booking online; hair salon booking online near me; hair salon booking sites; hair stylist booking sites; hair salon online booking system; beauty salon booking site
- **hair salon chatbot** (us): hair salon boy
- **nail salon website** (us): nail salon website examples; nail salon website template; nail salon website design; nail salon website template free download; nail salon website ideas; nail salon website near me; nail studio website; nail shop website; nail spa website
- **website for nail salon** (us): prices for nail salons near me; hours for nail salon near me; prices for nail salons; hours for nail salon in walmart; hours for nail salon; best website for nail salon; create website for nail salon; best prices for nail salons near me; opening hours for nail salon
- **nail salon website examples** (us): nail salon reviews examples; nail salon advertising examples; nail salon business description
- **what should a nail salon website include** (us): 
- **nail salon website cost** (us): 
- **nail salon booking website** (us): nail salon booking online; nail salon booking online near me; nail salon booking sites; nail salon online booking system; nail salon online booking near me open now; nail salon website examples
- **nail salon chatbot** (us): 
- **barber shop website** (us): barber shop websites; barber shop website template; barber shop website examples; barber shop website song; barber shop website design; barber shop website music; barber shop website template free download; barber shop website inspiration; barber shop website usa; barber shop website ideas
- **website for barber shop** (us): barber shop website examples; barbershop website ideas
- **barber shop website examples** (us): barbershop website ideas; barber shop description
- **what should a barber shop website include** (us): 
- **barber shop website cost** (us): 
- **barber shop booking website** (us): barber shop booking online; barber shop online booking near me; borden's barber shop booking online; camberwell barber shop booking online; barber shop website examples
- **barber shop chatbot** (us): 
- **spa website** (us): spa website examples; spa website design; spa website template; spa website meaning; spa websites in usa; spa website sample; spa website malaysia
- **website for spa** (us): website for spam calls; website for spare parts; website for space; website for spain visa application; website for spanish pronunciation; website for space exploration; website for spanish movies; website for spanish; website for spark driver
- **spa website examples** (us): spa website sample; med spa website examples; best spa website examples; spa website meaning; spa page example
- **what should a spa website include** (us): 
- **spa website cost** (us): 
- **spa booking website** (us): spa booking website template; resort booking website; resort booking website template; resort booking website design; spa booking online; spa booking online near me; spa booking sites; spa booking online app; spa booking online delhi
- **spa chatbot** (us): is alexa a chatbot
- **med spa website** (us): med spa websites; med spa website design; medical spa websites; med spa website templates; med spa website builder; med spa website examples; med spa website ideas; day spa website; med spa web design; best med spa websites
- **website for med spa** (us): ai website chatbot for med spas in miami; best website builder for med spa; spa website examples
- **med spa website examples** (us): spa website examples; spa page example; spa website meaning
- **what should a med spa website include** (us): 
- **med spa website cost** (us): 
- **med spa booking website** (us): med spa online booking; day spa online booking
- **med spa chatbot** (us): 
- **massage therapist website** (us): massage therapist websites; massage therapist website examples; massage therapist website template; massage therapist website design; massage therapy websites; massage therapy website templates; massage therapy website builder; massage therapy website ideas; massage therapist site; best massage therapist website
- **website for massage therapist** (us): website for massage therapy; best website for massage therapist; website builder for massage therapist; free website.for.massage therapist; website for massage business; booking websites for massage therapists; booking site for massage therapist; best website builder for massage therapists; massage therapy website examples
- **massage therapist website examples** (us): massage therapy website examples; how to report a massage therapist; at home massage therapists near me
- **what should a massage therapist website include** (us): 
- **massage therapist website cost** (us): 
- **massage therapist booking website** (us): massage therapy booking online; massage therapy booking sites; massage therapist online booking; massage therapy online booking near me; langara massage therapy booking online
- **massage therapist chatbot** (us): 
- **yoga studio website** (us): yoga studio websites; yoga studio website design; yoga studio website template; yoga studio website examples; yoga classes website; yoga classes website template; yoga center website; yoga class website design; yoga studio web design; best yoga studio websites
- **website for yoga studio** (us): website for yoga classes; website yoga studio; best website builder for yoga studio; yoga studio for beginners near me
- **yoga studio website examples** (us): yoga website ideas
- **what should a yoga studio website include** (us): 
- **yoga studio website cost** (us): 
- **yoga studio booking website** (us): 
- **yoga studio chatbot** (us): 
- **pilates studio website** (us): pilates studio websites; pilates studio website design; pilates studio website template; pilates class website; pilates studio web design; best pilates studio websites; pilates studio site; closest pilates studio to me; what is a pilates studio
- **website for pilates studio** (us): best website builder for pilates studio; is a pilates studio profitable; how much does it cost to open a pilates studio
- **pilates studio website examples** (us): 
- **what should a pilates studio website include** (us): 
- **pilates studio website cost** (us): 
- **pilates studio booking website** (us): 
- **pilates studio chatbot** (us): 
- **dance studio website** (us): dance studio websites; dance studio website design; dance studio website template; dance studio website examples; dance studio website inspiration; dance studio website builder; dance studio website ideas; dance classes website; dance company websites; dance studio web
- **website for dance studio** (us): best website builder for dance studios; studios for dance near me; can you rent a dance studio; dance companies near me for adults
- **dance studio website examples** (us): 
- **what should a dance studio website include** (us): 
- **dance studio website cost** (us): 
- **dance studio booking website** (us): 
- **dance studio chatbot** (us): dance bot studio
- **martial arts school website** (us): martial arts school website template; martial arts academy website; alpha martial arts academy website; martial arts school names; different types of martial arts classes
- **website for martial arts school** (us): 
- **martial arts school website examples** (us): 
- **what should a martial arts school website include** (us): 
- **martial arts school website cost** (us): 
- **martial arts school booking website** (us): 
- **martial arts school chatbot** (us): 
- **gym website** (us): gym websites; gym website examples; gym website design; gym website template; gym website template free; gym website india; gym website usa; gym website near me; gym website ideas; gym website ui
- **website for gym** (us): website for gym exercise; website for gym workout free; website for gym workout; website for gym equipment; website for gym training; website for gym wear; website for gym clothes; website for gymnastics scores; website for gym supplements
- **gym website examples** (us): gym website sample; best gym website examples; fitness website examples; website for gym workout
- **what should a gym website include** (us): 
- **gym website cost** (us): gym website price; how much is gym fees; how much is a gym subscription; what is the fees of gym near me; how much does it cost to buy a gym
- **gym booking website** (us): 
- **gym chatbot** (us): chatbot gym prompt; chatbot gym photo prompt; gym ai chatbot; gym group chatbot; pure gym chatbot; list of chatbots; chatbot trainer jobs; chatbot freelance jobs
- **personal trainer website** (us): personal trainer websites; personal trainer website examples; personal trainer website template; personal trainer website design; personal trainer website builder; personal trainer website ideas; personal trainer website inspiration; personal trainer website free; personal trainer website template free; personal trainer website template free download
- **website for personal trainer** (us): website for personal trainers; website for fitness trainer; website for personal training; website builder for personal trainers; best website for personal trainers; website template for personal trainer; free websites for personal trainers; client portal for personal trainers; best website builder for personal trainers; best website platform for personal trainers
- **personal trainer website examples** (us): personal training website examples; personal training landing page examples; personal website examples
- **what should a personal trainer website include** (us): 
- **personal trainer website cost** (us): 
- **personal trainer booking website** (us): how much does personal training cost
- **personal trainer chatbot** (us): personal trainer bot
- **dentist website** (us): dentist website design; dentist website templates; dentist websites for kids; dentist website templates free; dentist website usa; dentist website examples; dentist website ui; dentist website inspiration; can i see a dentist online
- **website for dentist** (us): website for dentistry; website for dentist reviews; nhs website for dentists; website development for dentists; best website for dentist; portfolio website for dentist; best website for dentist reviews; website template for dentist; dentist website for kids
- **dentist website examples** (us): dental website examples; dentist website sample; dental clinic website examples; dental website design examples; best dental website examples; dental website ideas; dental websites in usa
- **what should a dentist website include** (us): 
- **dentist website cost** (us): dental website cost; dental website design cost; how much does dentists cost; how much should a dentist cost; how much is dentist cost; how much does private dentist cost
- **dentist booking website** (us): dentist appointment website'; dentist booking online; dentist booking online near me; dental clinic booking website; book dental appointment online near me; can i see a dentist online; how to book a dentist
- **dentist chatbot** (us): dental chatbot; dental chatbot ai; dentist ai chatbot
- **physical therapist website** (us): physical therapist website design; physical therapy website; physical therapy websites exercises; physical therapy website template; physical therapy website examples; physical therapy website builder; physical therapist online degree; physical therapist online; physical therapist online program
- **website for physical therapist** (us): websites for physical therapists; website for physical therapy exercises; website for physical therapy; best websites for physical therapists; best ceu website for physical therapists; best website for physical therapy; how to find a physical therapist; can you do physical therapy school online
- **physical therapist website examples** (us): physical therapy website examples; website for physical therapy exercises; 10 examples of physical health; what are different types of physical therapists
- **what should a physical therapist website include** (us): 
- **physical therapist website cost** (us): 
- **physical therapist booking website** (us): physical therapy online booking; at home physical therapists near me; do physical therapists take blood pressure; is physical therapy open on weekends; can you do physical therapy school online
- **physical therapist chatbot** (us): 
- **chiropractor website** (us): chiropractic websites; chiropractic website templates; chiropractic website hosting; chiropractic website design; chiropractic website design companies; chiropractic websites by perfect patients; chiro website pro; chiropractic website company; chiropractic website builder
- **website for chiropractor** (us): website for chiropractors; website design for chiropractors; best website builder for chiropractors; chiropractor webster method; webster technique chiropractor near me; where can i find a chiropractor
- **chiropractor website examples** (us): chiropractic website examples; chiropractor webster method; health website examples
- **what should a chiropractor website include** (us): 
- **chiropractor website cost** (us): 
- **chiropractor booking website** (us): chiropractor booking online; chiropractor online booking near me; book a chiropractor near me; chiropractic nervous system scan near me; webster technique chiropractor near me
- **chiropractor chatbot** (us): 
- **vet clinic website** (us): vet clinic website design; vet clinic website template; pet clinic website; animal clinic website; pet clinic website templates; vet hospital website; pet clinic website design; pet clinic website templates free download; vet clinic web design
- **website for vet clinic** (us): 
- **vet clinic website examples** (us): 
- **what should a vet clinic website include** (us): 
- **vet clinic website cost** (us): 
- **vet clinic booking website** (us): vet clinic online booking; do you need to book a vet appointment
- **vet clinic chatbot** (us): 
- **tutoring website** (us): tutoring websites; tutoring websites for teachers; tutoring websites for students; tutoring websites free; tutoring websites online; tutoring website examples; tutoring websites jobs; tutoring websites to become a tutor; tutoring website design; tutoring websites that pay
- **website for tutoring** (us): website for tutoring online; website for tutoring business; websites for tutoring jobs; website for online tutoring jobs; best website for tutoring; website for math tutoring; best website for tutoring business; best website for tutoring jobs; best website for tutoring online
- **tutoring website examples** (us): tutorial website examples; private tutoring website examples; personal tutoring website examples; tutor lms website examples; tutoring examples; what is the best free online tutoring website
- **what should a tutoring website include** (us): 
- **tutoring website cost** (us): online tutoring cost; online tutoring cost per hour; how much should i charge to be a tutor; how much does a tutor cost
- **tutoring booking website** (us): tutor booking website; tutoring booking site; tutoring website examples; how much to charge for online tutoring
- **tutoring chatbot** (us): ai tutoring chatbot; chat based tutoring jobs; chat based online tutoring jobs; tutor rates
- **music school website** (us): music school website templates; music school website templates free download; music school website design; music school website examples; school music websites free; music academy website; music classes website; music education websites; music lessons website
- **website for music school** (us): website for music lessons; kids music website for school; free music website for school; can you get a music education degree online; what colleges offer music education
- **music school website examples** (us): music website examples; music teacher website examples; music sites for school
- **what should a music school website include** (us): 
- **music school website cost** (us): 
- **music school booking website** (us): 
- **music school chatbot** (us): 
- **daycare website** (us): daycare website templates; daycare website examples; daycare website design; daycare website builder; daycare website ideas; daycare websites near me; daycare website quebec; daycare website templates free; day care websites in usa
- **website for daycare** (us): website for daycare violations; website for daycare centers; website for daycare reviews; state website for daycares; state website for daycare violations; government website for daycare; website builder for daycare; dhs website for daycares; free website for daycare
- **daycare website examples** (us): childcare website examples; daycare reviews examples; child care profile example
- **what should a daycare website include** (us): 
- **daycare website cost** (us): 
- **daycare booking website** (us): babysitting booking website; daycare website examples; daycare brochure examples
- **daycare chatbot** (us): 
- **cleaning business website** (us): cleaning business website template; cleaning business website ideas; cleaning business website builder; cleaning business website design; cleaning business website examples; cleaning business websites in usa; cleaning business website free; cleaning business website cost; cleaning service website
- **website for cleaning business** (us): free website for cleaning business; best website for cleaning business; website builder for cleaning business; website design for cleaning business; create website for cleaning business; booking website for cleaning business; website for my cleaning business; website maker for cleaning business; website for cleaning company
- **cleaning business website examples** (us): cleaning service website examples; commercial cleaning website examples; cleaning business website ideas; clean website examples; cleaning business websites; cleaning company websites; cleaning business description example
- **what should a cleaning business website include** (us): 
- **cleaning business website cost** (us): how much should i charge to clean a business; cleaning business websites
- **cleaning business booking website** (us): cleaning service booking website; cleaning service booking online; cleaning company online booking; cleaning business websites
- **cleaning business chatbot** (us): 
- **landscaping website** (us): landscaping websites; landscaping website templates; landscaping website design; landscaping website examples; landscaping website design free; landscaping website ideas; landscaping websites in usa; landscaping website builder; landscaping websites in australia; landscaping website inspiration
- **website for landscaping** (us): website for landscaping business; website builder for landscaping business; best website for landscaping; website design for landscaping; best website for landscaping ideas; best website for landscaping business; ai website for landscaping; create a website for landscaping; best website builder for landscaping business
- **landscaping website examples** (us): lawn care website examples; gardening website examples; best landscaping website examples; landscape photography website examples; landscaping website ideas; landscaping examples
- **what should a landscaping website include** (us): 
- **landscaping website cost** (us): 
- **landscaping booking website** (us): 
- **landscaping chatbot** (us): 
- **photographer website** (us): photographer websites; photographer website builder; photographer website examples; photographer websites inspiration; photographer website ideas; photographer website design; photographer website templates; photographer website portfolio; photographer website design ideas; photographer website ui
- **website for photographer** (us): website for photographers; website for photographers to share photos; website for photographers to upload photos for clients; website for photographers portfolio; website for photographers to sell photos; website for photographers free; website for photographers and videographers; website for photographers to sell prints; website for photographers to upload photos; website for photographers reddit
- **photographer website examples** (us): photography website examples; photography website examples reddit; photographer website sample; photography page examples; photography sites examples; photographer portfolio website examples; wedding photographer website examples; best photographer website examples; freelance photographer website examples
- **what should a photographer website include** (us): what should a photography website include
- **photographer website cost** (us): photography website cost
- **photographer booking website** (us): photography booking website template; photography booking website free; photographer booking online; photographer booking site free; best photography booking website; wedding photography booking website; photographer online booking system; how much does it cost to book a photographer
- **photographer chatbot** (us): 
- **restaurant website** (us): restaurant website design; restaurant website examples; restaurant website templates; restaurant website builder with online ordering; restaurant website ideas; restaurant website inspiration; restaurant website with online ordering; restaurant website booking; restaurant website india
- **website for restaurant** (us): website for restaurant bookings; website for restaurant bookings nyt; website for restaurant reservations; website for restaurant bookings four letters; website for restaurant bookings nyt crossword clue; website for restaurant jobs; website for restaurants bookings; website for restaurant bookings crossword clue; website for restaurant bookings nyt crossword
- **restaurant website examples** (us): restaurant website examples in india; cafe website examples; restaurant website samples; shopify restaurant website examples; good restaurant website examples; restaurant website design examples; best restaurant website examples; square restaurant website examples; wix restaurant website examples
- **what should a restaurant website include** (us): what should a restaurant website have; do restaurants need websites
- **restaurant website cost** (us): restaurant website cost in india; restaurant website design cost; restaurant website development cost; average restaurant website cost
- **restaurant booking website** (us): restaurant booking website nyt; restaurant booking website us; restaurant booking websites usa; restaurant booking website test; what is restaurant reservation
- **restaurant chatbot** (us): restaurant chatbot examples; restaurant chatbot github; restaurant chatbot dataset; restaurant chatbot project; restaurant reservation chatbot; restaurant ai chatbot; restaurant recommendation chatbot; restaurant ordering chatbot; restaurant whatsapp chatbot
- **cafe website** (us): cafe website design; cafe website examples; cafe website template; cafe website for studying; cafe website for jobs; cafe website ideas; cafe website in india; cafe website template free; cafe website inspiration
- **website for cafe** (us): website for cafeteria food; website design for cafe; best website for cafe; website for cyber cafe; 3d website for cafe; website template for cafe; website ideas for cafe; website for rent cafe; website builder for cafe
- **cafe website examples** (us): restaurant website examples; cafe menu examples; coffee shop website examples; restaurant website examples in india; cafe website sample; cafeteria menu examples; best cafe website examples; small cafe website examples; cafe examples
- **what should a cafe website include** (us): what should a restaurant website include; what should a restaurant website have; what does a restaurant menu include; cafe website examples; what is a cafe plan; cafe description ideas; cafe content ideas; cafe signage ideas
- **cafe website cost** (us): restaurant website cost; cafe menu costing spreadsheet; restaurant website cost in india; cafe menu costco; cafe menu costing; cafe website price; cafÃ© costermans menu; cafe costa menu; cafÃ© costumice menu; cafe costaz menu
- **cafe booking website** (us): restaurant booking website; restaurant booking website usa; restaurant booking website us; restaurant booking website nyt; restaurant booking website project; restaurant booking website res; restaurant booking website template; restaurant booking website design; restaurant booking website japan
- **cafe chatbot** (us): edcafe chatbot; ai chatbot cafe; ai chatbot cafe nyc; cafe oder kaffee; cafe business model example; cafe cafe phone number

### Pass 2: US, targeted question forms (83 calls)
- **best website builder for hair salon** (us): best website builder for beauty salon; best website builder for hair stylist; which website builder is best for artists
- **best website builder for barbershop** (us): best website builder for barbers; best website builder for hair salon; barbershop website ideas; what is the best website builder for churches; barbershop website examples
- **best website builder for nail salon** (us): nail salon website examples; which website builder is best for artists; nail salon with the best reviews
- **best website builder for yoga studio** (us): yoga studio design requirements; yoga studio design ideas
- **best website builder for pilates studio** (us): is a pilates studio profitable; can you do pilates at home reddit
- **best website builder for dance studio** (us): best website builder for dance studios; which website builder is best for artists
- **best website builder for personal trainers** (us): 
- **best website builder for chiropractors** (us): chiropractor webster method; natural way chiropractic reviews; what is the best website builder for churches
- **best website builder for med spa** (us): 
- **best website builder for cleaning business** (us): best website builder for small cleaning business; cleaning business website ideas; create a cleaning business website for free; cleaning business websites
- **best website builder for daycare** (us): best website builder for childcare business; daycare reviews examples; daycare website examples; which website builder has the best templates
- **best website builder for music teachers** (us): which website builder is best for artists; music teacher website examples
- **best website builder for tutors** (us): best website builder for tutoring business; best website builder for teachers; best free website builder for teachers; best website builder for music teachers; best website builder for yoga teachers; websites for tutoring jobs; what is the best free online tutoring website; which online tutoring is best; which website builder is best for artists
- **best website builder for dentists** (us): best website builder for dental office; best website design for dental clinic; top 10 dental websites
- **best website builder for restaurants** (us): best website design for restaurants; best website builder for restaurant online ordering; best ai website builder for restaurants; best website builder for small restaurants; best free website builder for restaurant; best website builder for small business restaurant; what is the best website builder for churches; which website builder has the best templates; beste restaurants knokke
- **do salons need a website** (us): 
- **does a hair salon need a website** (us): 
- **do barbers need a website** (us): do barbers have websites; why do barbers need a license; do barbers need a license uk; is a mobile barber legal; is it legal to run a barber shop from home
- **do nail salons need a website** (us): 
- **do massage therapists need a website** (us): 
- **do personal trainers need a website** (us): do personal trainers need a license; do personal trainers need to be certified
- **do yoga studios need a website** (us): 
- **do dentists need a website** (us): 
- **do restaurants need a website** (us): 
- **do cleaning businesses need a website** (us): 
- **do landscapers need a website** (us): 
- **do daycares need a website** (us): 
- **do music teachers need a website** (us): 
- **do chiropractors need a website** (us): 
- **do photographers need a website** (us): what are the best websites for photographers
- **should i put prices on my website** (us): should i include pricing on my website; should i list my prices on my website; should you put your prices on your website
- **should salons post prices** (us): 
- **should i put my prices on my salon website** (us): 
- **salon website must haves** (us): 
- **beauty salon website examples** (us): hair salon website examples; beauty salon website sample; best beauty salon website examples; beauty salon website ideas; beauty website examples; salon website ideas; hair salon website ideas
- **hair salon online booking system** (us): beauty salon online booking system; best beauty salon online booking system; best online booking system for hair salon; online hair salon booking near me; can i book a hair appointment online
- **best booking app for hair salon** (us): best booking app for beauty salon; best booking system for hair salon; best booking app for hair stylist; best booking system for beauty salon; best online booking system for hair salon; best online booking system for beauty salon; best app for hair salon appointment; can i book a hair appointment online; online hair salon booking near me
- **best booking app for nail salon** (us): best booking system for nail salon; best online booking system.for nail salon; best booking app for nail techs; online nail salon booking near me
- **best booking app for barbers** (us): best booking app for barbers reddit; best booking system for barbers; best appointment app for barbers; best booking software for barbers; top booking apps for barbers; best free booking app for barbers; best online booking app for barbers; best appointment scheduling app for barbers; is there an app for barbers
- **best booking software for pilates studio** (us): best booking system for pilates studio; how much does it cost to open a pilates studio; is a pilates studio profitable
- **best booking software for dance studio** (us): 
- **best booking app for personal trainers** (us): best booking system for personal trainers; best booking software for personal trainers; best online booking system for personal trainers; what apps do personal trainers use; scheduling app for personal trainers; apps to find personal trainers
- **best booking app for massage therapist** (us): best booking system for massage therapist; best booking software for massage therapists; best online booking system for massage therapist; best appointment scheduling app for massage therapists; best online booking system for massage therapist free; online booking massage therapy near me; how to book a massage appointment
- **how to add booking to website** (us): how to add booking to pixieset website; how to add booking to wix website; how to add booking to square website; how to add appointment booking to website; how to add booking to canva website; how to add booking link to website; how to add booking to your website; how to add booking system to website; how to add booking calendar to website
- **how to add vagaro to website** (us): how to add vagaro to wix website; what is vagaro website; how to add services on vagaro
- **how to add square appointments to website** (us): how to add square to my website; can i add square to my website
- **how to change website on google business profile** (us): change profile picture on google business; how to change business profile on google
- **how to update website on google maps** (us): how to change website on google maps; how to update google maps website; how to add website on google maps; how to get google maps on website; how to change language on google maps website; how to update google sites; how to update website on google; how do i update my website on google; how to get google to update maps; can i use google maps on my website
- **what happens when your domain expires** (us): what happens when a domain expires godaddy; what happens when a domain expires namecheap; what happens when your domain name expires; what happens when a website expires; what to do when a domain expires; what happens when a website certificate expires; what happens after a domain expires; what happens if a domain expires during transfer; what to do when a website certificate expires
- **what happens if i let my domain expire** (us): if i let my domain expire; what happens if you let your domain name expire; what happens to a domain when it expires
- **expired domain redirecting to spam** (us): 
- **how to add click to call on website** (us): how to add a click to call button on website
- **how to make phone number clickable on website** (us): how to make phone number link on website; make phone number clickable; can you hyperlink a phone number
- **dental online booking system** (us): online dental appointment system; online dental appointment booking system; dental clinic online appointment system; book dental appointment online near me; book dental appointment near me
- **dental practice online booking** (us): dental office online booking; johnstone dental practice online booking; bupa dental care online booking; bupa dental care online booking service; maltings dental surgery online booking; smile dental care online booking; gentle dental care online booking; dental care book online; victoria house dental practice online appointment booking
- **ai chatbot for gym** (us): ai chat for gym; ai bot for gym; best ai chatbot for gym; ai chatbot for fitness; best ai chat for gym; ai chatbot benefits; ai chatbot example; how to train ai chatbot; ai chatbot jobs
- **chatbot for gym website** (us): 
- **ai chatbot for med spa** (us): ai website chatbot for med spas in miami; ai chatbot example; ai chatbot benefits; ai chatbot uses; ai chatbot jobs
- **ai receptionist for med spa** (us): what to wear to a medical receptionist interview
- **ai chatbot for restaurant website** (us): 
- **ai chatbot for chiropractors** (us): 
- **ai chatbot for physical therapy** (us): 
- **ai chatbot for veterinary clinic** (us): 
- **ai chatbot for cleaning business** (us): 
- **ai chatbot for real estate website** (us): 
- **veterinary website examples** (us): veterinary websites for information
- **veterinary clinic website** (us): veterinary clinic website templates; veterinary clinic website design; veterinary hospital website; veterinary services website; veterinary practice website; veterinary clinic site; clemmons veterinary clinic website; best veterinary clinic websites; riverwood veterinary clinic website
- **physical therapy website examples** (us): 10 examples of physical health; website for physical therapy exercises; 5 examples of physical health; physical dimensions of health examples
- **chiropractic website examples** (us): chiropractor webster method; health website examples
- **med spa website design** (us): med spa web design; spa website examples; med spa design ideas
- **music teacher website examples** (us): music teacher resume examples
- **piano teacher website** (us): piano teacher website template; piano teacher website examples; piano teaching website; piano teaching website free; piano lessons website; piano lessons website free; piano tutor website; piano teachers association website; piano teachers near me for adults
- **childcare website examples** (us): daycare website examples; child care profile example; family website examples
- **cleaning service website examples** (us): cleaning company website examples; cleaning service website samples; clean website examples
- **lawn care website examples** (us): lawn care services examples; lawn care business description example
- **personal trainer website examples** (us): personal training website examples; personal training landing page examples; personal website examples
- **pilates website examples** (us): 
- **dance studio website examples** (us): 
- **coffee shop website examples** (us): coffee shop website sample; coffee shop website design examples; cafe website examples; coffee shop website ideas; coffee shop about us example
- **restaurant website cost** (us): restaurant website cost in india; restaurant website design cost; restaurant website development cost; average restaurant website cost
- **what should a restaurant website have** (us): do restaurants need websites
- **photography website cost** (us): 
- **tutor booking website** (us): tutoring website examples; what is the best free online tutoring website

### Pass 3: UK (25 calls)
- **dental practice website** (gb): dental practice website design; dental practice website template; dental clinic website; dental clinic website template; dental clinic website design; dental care website; dental office website; dental care website templates; dental clinic website ideas
- **dental website examples** (gb): dentist website examples; dental website sample; dental clinic website examples; dental website design examples; best dental website examples; dental assistant bio for website examples; dental website ideas; dental websites in usa; dental clinic website ideas
- **online dental appointment booking system** (gb): online dental appointment near me; book dental appointment online near me; how do you schedule a dental appointment
- **dental website cost** (gb): dental website design cost; how much does it cost to build a dental office
- **hairdresser website** (gb): hairdresser websites; hairdresser website design; hairdresser website template; hairdresser website examples; hairdresser website ideas; best hairdresser websites; mobile hairdresser website; hairdresser salon website; hairdresser portfolio website; hairdresser booking website
- **beauty salon website examples** (gb): hair salon website examples; beauty salon website sample; best beauty salon website examples; beauty salon website ideas; beauty website examples; salon website ideas; hair salon website ideas
- **barbers website** (gb): haircut website; barber website template; barber website design; haircut website for men; barber website song; haircut website upload photo; barber website template free; haircut website free; barber website examples
- **best booking system for hair salon** (gb): best booking system for beauty salon; best online booking system for hair salon; best online booking system for beauty salon; cheapest salon booking system; online hair salon booking near me
- **best booking app for barbers** (gb): best booking app for barbers reddit; best booking system for barbers; best appointment app for barbers; best booking software for barbers; top booking apps for barbers; best free booking app for barbers; best online booking app for barbers; best appointment scheduling app for barbers; is there an app for barbers
- **physiotherapy website** (gb): physiotherapy website templates; physiotherapy website in india; physiotherapy websites in usa; physiotherapy website ideas; physiotherapy website examples; physiotherapy website inspiration; physiotherapy website templates free download; physiotherapy website theme; physiotherapy website uk; physiotherapy website design template
- **physio website examples** (gb): physiotherapy website examples; health website examples
- **nursery website examples** (gb): preschool website examples; childcare website examples; nursery examples
- **cleaning company website examples** (gb): cleaning services website examples; clean website examples; cleaning company websites
- **tutoring website** (gb): tutoring websites; tutoring websites uk; tutoring websites for teachers; tutoring websites for students; tutoring websites jobs; tutoring website examples; tutoring website template; tutoring websites online; tutoring websites to become a tutor; tutoring website design
- **personal trainer website examples** (gb): personal training website examples; personal training landing page examples; personal website examples
- **dance school website** (gb): dance school website templates; dance school website design; dance studio website; dance academy website; dance class website; dance studio website design; dance studio website template; dance academy website template; dance class website template
- **yoga studio website examples** (gb): yoga website ideas
- **pilates studio website** (gb): pilates studio website design; pilates studio website template; pilates class website; pilates studio web design; best pilates studio websites; pilates studio site; closest pilates studio to me; what is a pilates studio
- **piano teacher website** (gb): piano teacher website template; piano teacher website examples; piano teaching website; piano teaching website free; piano lessons website; piano lessons website free; piano tutor website; piano teachers association website; piano teachers near me for adults
- **massage therapist website** (gb): massage therapist websites; massage therapist website examples; massage therapist website template; massage therapist website design; massage therapy websites; massage therapy website templates; massage therapy website builder; massage therapy website ideas; massage therapist site; best massage therapist website
- **what happens when your domain expires** (gb): what happens when a domain expires godaddy; what happens when a domain expires namecheap; what happens when your domain name expires; what happens when a website expires; what to do when a domain expires; what happens when a website certificate expires; what happens after a domain expires; what happens if a domain expires during transfer; what to do when a website certificate expires
- **how to change website on google maps** (gb): how to change home page on google maps; how to change website link on google maps; how to change language on google maps website; how to change the background on google sites; how to change work on google maps; how to change on google maps
- **should i put prices on my website** (gb): should i include pricing on my website; should i list my prices on my website; should you put your prices on your website
- **ai chatbot for gym** (gb): ai chat for gym; ai bot for gym; best ai chatbot for gym; ai chatbot for fitness; best ai chat for gym; ai chatbot benefits; ai chatbot example; how to train ai chatbot; ai chatbot jobs
- **dog grooming website** (gb): dog grooming website design; dog grooming website examples; dog grooming website templates; dog grooming website ideas; dog grooming website builder; dog grooming websites uk; dog grooming sites; dog grooming site shopify com; best dog grooming websites

### Pass 4: US, extra niches and checks (10 calls)
- **dog grooming website** (us): dog grooming website examples; dog grooming website design; dog grooming website templates; dog grooming website ideas; dog grooming website builder; dog grooming websites uk; dog grooming sites; dog grooming site shopify com; best dog grooming websites
- **tattoo shop website** (us): tattoo shop websites; tattoo shop website design; tattoo shop website ideas; tattoo shop website templates; tattoo studio website; tattoo studio website template; tattoo studio website design; tattoo parlor website; tattoo studio website inspiration; tattoo shop prices
- **esthetician website** (us): esthetician websites; esthetician website examples; esthetician websites for products; esthetician website template; esthetician website design; esthetician website ideas; esthetician website builder; esthetician website inspo; esthetics website; esthetician supply websites
- **lash tech website** (us): lash tech website template; lash tech booking website; lash tech description
- **driving school website** (us): driving school website templates; driving school website templates free download; driving school website github; driving school website usa; driving school website uk; driving school website builder; driving school website examples; driving school website ui; driving school website ideas
- **hair stylist website examples** (us): hair salon website examples; hair stylist website templates; hair stylist bio examples for website; hair salon website ideas
- **how to add a click to call button on website** (us): 
- **what happens when your domain name expires** (us): what happens when a domain is expired; what happens to a website when the domain name expires; what happens if you let your domain name expire; does my domain name expire
- **how to change website on google maps** (us): how to change home page on google maps; how to change website link on google maps; how to change language on google maps website; how to change the background on google sites; how to change work on google maps; how to change on google maps
- **should i list my prices on my website** (us): should i include pricing on my website
