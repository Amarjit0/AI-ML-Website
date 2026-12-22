# Home page redesign: decision record (2026-12-14)

Inputs: the two research reports, my own read of pixelik.com, operate.so, layer9.com, hellomatik.com, ratel.sh and corridoradvisors.com, and screenshots of the current page (9,307px at 1440, 14,049px at 375).

## Final order: one job per section

| # | Section | Its one job | Surface |
|---|---|---|---|
| 1 | Hero | Say what we do in 10 seconds and show work finishing | dark + light-fibre shader |
| 2 | Industries strip (marquee) | Say who it's for | dark |
| 3 | What we build (bento) | Six services, each tied to a different concrete task | dark |
| 4 | What changes (Today / With us) | Show the before and after without numbers we don't have | marble, dark glow card |
| 5 | How we work (process film) | How a project runs: duration and what you receive at each step | dark |
| 6 | Proof | Something real to try (the assistant) plus one clearly labelled sample walk-through | marble |
| 7 | Ways to work | What it costs, how to start, and what we commit to | dark |
| 8 | FAQ | Remaining objections; route to the assistant or a person | dark |
| 9 | Final CTA | What the first call produces, who it's with, and that it's free | dark + glow |

## Kept, cut, merged, added

- **Hero kept** (owner's wow animation). The `[N] systems shipped…` line is **cut**: report 1 #2 and report 2 rule 12 (weak or empty numbers hurt more than none; weevolveit's "000%" counters show the failure). It's replaced by three commitments we can keep today: fixed price agreed before we start, you own the code, working software every week. This also moves ownership to the first screen (report 1 #5).
- **Hero console**: the run log now shows several workflows finishing, each with a time-to-done (parloa pattern, report 2 structure #1). The invoice story is taken out of it, because the process film owns that story.
- **Marquee kept as a motion element, but it now lists industries**, not services. The services were listed twice back to back (marquee, then bento); report 2 flags exactly this on dolsten. The owner's "slider in place of logos" survives, with its pause button.
- **Problem line and Benefits merged into one "Today / With us" comparison** (operate.so; report 2 structure #2). It keeps the owner's Atomik-style dark glow card on a light panel, but drops the second invoice chart (12 h → 1.5 h), the second 0m 48s, and the near-twin headline "Less admin. More room to grow."
- **Bento kept**: six cards, each a different task (hellomatik). Vignettes changed so none repeat another section's example: the agent chases lapsed customers (not invoices), extraction reads a supplier contract (not INV-2041), and the dashboard shows deliveries (not orders, which the hero uses).
- **Process kept** (the owner's Apple-style film) and is now the only home for the invoice-entry example. Each step adds "You get…" (report 2 #7; report 1 #7, pixelik's durations). "Where your hours go" is said once only: Discover. The plan cards now say which steps they cover (Audit = step 01, Build = steps 02–03, Partner = step 04 onwards) instead of repeating them; this matches the FAQ, where the fixed-price quote comes after the audit.
- **Selected work replaced by "Proof"**: the live assistant as a working system we built (pixelik's "we deploy on ourselves first"; report 1 #10), plus one sample reframed as a "what we'd build" walk-through in Challenge / What we'd build / What changes form, with no invented metrics (report 1 #4, report 2 #13).
- **Ways to work**: starting-price placeholders per plan (report 2 #6), a risk-reversal line (corridor), and the four commitments each with one line of detail (layer9). Duplicated "we map how your team works" copy cut.
- **FAQ kept**; the side note now offers both the assistant and a person (report 1 #10, report 2 #10).
- **Final CTA**: says what the first call produces (hellomatik) and adds who the call is with, as a founder placeholder with photo slot (report 1 #3, report 2 #9). Location and company registration go in the same row and the footer (ratel, pixelik, newgenre).

## Where I disagreed with the research

- **Auto-advancing process (NN/g carousel guidance).** Kept, because the owner approved it and the stage is illustrative (every step's text is always visible in the list, so nothing is hidden behind the timer). I changed its behaviour to remove the real carousel problems. It plays **once** through when in view and stops on the result, so there's no endless loop competing with the hero and marquee (report 2 #5). **Clicking a step stops autoplay**, so a visitor's choice is never taken away; the scene's micro-animation still plays. It still pauses off-screen, has pause and play (and replay at the end), and starts paused with reduced motion.
- **A separate "Who you'll work with" section** (report 2 structure #6) was folded into the final CTA instead. A whole section of placeholders would be the most visibly empty thing on the page, and would add length. The person is most persuasive right beside "Book a call": this is who you'll talk to. Once there's a real photo and bio it can grow into its own section.
- **Safety and ownership as its own section** (report 2 #8) merged with Ways to work: they answer the same buying question ("what am I committing to?"), and the page must not grow.
- **Industries in the marquee** rather than the report's suggestion to remove the marquee: the owner asked for that motion strip, and "who it's for" is a job no other home section does.

## Placeholders the owner must fill (all marked `TODO(content)`)

- Founder name, role, photo, one-line bio: `lib/site-config.ts` → `founder`
- Location (city, country): `lib/site-config.ts` → `company.location`
- Company registration (country and number): `lib/site-config.ts` → `company.registration`
- Starting prices for Audit, Build and Partner: `lib/content/engagements.ts` → `price`
- Company name, contact email, booking month, social links (unchanged, already pending)
- Sample walk-through (support triage) stays labelled "Sample" until a real project replaces it: `components/sections/home/proof.tsx`
- Hero secondary CTA now goes to "See how it works" (#process) instead of /work, as all work is still sample. Switch it back once real case studies exist.
- Industries list (spec default; confirm it's who you serve): `lib/site-config.ts` → `industries`
- Hero proof numbers are removed from the home page but `proofStats` is kept for the inner Results section.
