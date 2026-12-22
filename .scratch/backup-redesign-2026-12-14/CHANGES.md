# Home redesign, 2026-12-14: changed files

Backups of every pre-existing file below are in this folder, with the same paths.
Decision record: `.scratch/website/redesign-decision.md`.

## Modified (backed up here)
- app/page.tsx
- components/sections/home/hero.tsx
- components/sections/home/services-marquee.tsx  (now lists industries)
- components/sections/home/services-bento.tsx    (shorter vignette area on small cards below lg)
- components/sections/home/process-stage.tsx      (plays once, click stops autoplay, replay, "You get" line)
- components/sections/home/engagements.tsx
- components/sections/home/faq.tsx
- components/sections/final-cta.tsx
- components/mockups/operations-console.tsx
- components/mockups/run-log.tsx
- components/mockups/vignettes/chat.tsx
- components/mockups/vignettes/extraction.tsx
- components/mockups/vignettes/dashboard.tsx
- components/layout/footer.tsx                    (company registration placeholder)
- lib/content/engagements.ts                      (steps, price, priceUnit fields)
- lib/content/process.ts                          (deliverable field)
- lib/site-config.ts                              (founder, location, registration)
- lib/assistant/knowledge.ts
- lib/assistant/local-answers.ts
- (backed up but unchanged: components/sections/home/process.tsx, lib/content/trust.ts)
- Test scripts outside the project, also backed up here: home.mjs, process.mjs

## Added
- components/sections/home/comparison.tsx
- components/sections/home/proof.tsx
- components/ui/glow-card.tsx

## Deleted (nothing imports them any more; copies are in this folder)
- components/sections/home/benefits.tsx
- components/sections/home/problem.tsx
- components/sections/home/selected-work.tsx

Kept although now unused on the home page, for the coming /work page:
components/work/case-study-card.tsx, components/mockups/covers.tsx, lib/work.ts.

## Revert (run from the project root, in Git Bash)
    B=.scratch/backup-redesign-2026-12-14
    (cd $B && find app components lib -type f) | while read f; do cp "$B/$f" "$f"; done
    rm components/sections/home/comparison.tsx components/sections/home/proof.tsx components/ui/glow-card.tsx
