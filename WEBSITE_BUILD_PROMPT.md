# Website build prompt

> **How to use:** fill in section 0, then paste everything below the line into Claude Code opened in an empty project folder. Anything left as `{{...}}` becomes a clearly marked placeholder on the site.

---

## 0. Inputs

| Field | Value |
|---|---|
| Company name | `{{COMPANY_NAME}}` |
| Domain | `{{DOMAIN}}` |
| One-line positioning | `{{e.g. "We build AI agents and custom software that take the busywork out of growing a business."}}` |
| Services offered | `{{list; default list in 5.2 §4 if blank}}` |
| Industries served | `{{list; default list in 5.2 §8 if blank}}` |
| Contact email | `{{EMAIL}}` |
| Booking link (Cal.com / Calendly) | `{{BOOKING_URL}}` |
| Location / timezone | `{{LOCATION}}` |
| Real case studies (client or anonymised, problem, what we built, results with numbers, stack, timeline) | `{{CASE_STUDIES}}` |
| Client logos we have permission to show | `{{CLIENT_LOGOS}}` |
| Testimonials (quote, name, role, company) | `{{TESTIMONIALS}}` |
| Team members (name, role, photo) | `{{TEAM}}` |
| Pricing to show (or "hide") | `{{PRICING}}` |
| Logo file and brand colour, if any | `{{LOGO}}`, `{{BRAND_COLOR}}` |

---

## 1. Your task

You are a senior product designer and front-end engineer. Build a production-ready **landing + portfolio website** for **{{COMPANY_NAME}}**, an AI and software agency.

**What the company does:** helps businesses grow by building automated tools for their specific problems. Some are AI-backed (agents, assistants, document and data extraction, AI search over company knowledge, chat and voice bots). Some are conventional custom software (internal tools, dashboards, integrations between existing systems, workflow automation). The common thread: find where a team loses hours, money or customers, and build software that fixes it.

**Who visits:** owners, operators and department heads at small and mid-sized companies. Most are not technical. They care about hours saved, revenue gained, errors removed, how fast they see results, owning what they pay for, and keeping their data safe.

**The site's job:** get qualified visitors to book a discovery call. Its second job is to prove capability through the portfolio.

**Visual direction:** combine the best of two reference sites, **Linear** (linear.app) and **Cohere** (cohere.com). Section 2 is a distilled analysis of both, including values taken from their live CSS. Work from it. Take design principles only: do **not** copy their text, logos, illustrations, icons or licensed fonts.

---

## 2. Design direction

### 2.1 Take from Linear: structure, craft, a product feel
- Near-black canvas with **layered surfaces**: depth comes from several barely different greys, not drop shadows.
- **1px translucent hairline borders** (white at 6–14% opacity) on cards, nav and dividers.
- Variable sans (Inter) with **in-between weights**: about 510 for UI and 590 for headings. **Tight negative tracking** on large titles (−0.022em).
- **Four-step grey text hierarchy**: pure white is reserved for headings and key phrases.
- A **realistic product UI as the hero visual**, built in code, instead of stock illustration.
- **Sparse sections**: each makes one point with one to three cards. Headings follow a two-sentence "Thing. Benefit." pattern.
- **Numbered process steps** (theirs are Intake → Plan → Build → Review).
- Small "New" / "Beta" pill badges.
- **Customer quotes placed between feature sections**, not lumped together at the end.
- A short, confident closing CTA with two buttons.
- Precise easing curves and fast hover transitions.

### 2.2 Take from Cohere: warmth, editorial scale, enterprise trust
- **Huge display headline**: 96px on desktop, 60px on mobile, line-height 1.0, −0.02em tracking, written as a **two-beat line** (their pattern: "Your X. Your Y.").
- **Uppercase monospace eyebrows** (12px) above every section heading.
- **Consistent section rhythm**: eyebrow → heading → one sentence → "Explore →" link.
- **Warm light "marble" surfaces** (#fafafa / #f5f5f5) used as **inset rounded panels**.
- **Sand-coloured hairline grid cells** (#d7cfc1, 20px radius) as decorative structure.
- One **signature multi-hue gradient** (coral → violet → blue), used sparingly.
- **Pill-shaped buttons.**
- A thin **announcement bar** above the nav.
- A **logo marquee with a pause control**.
- An **industries section** built as tabs: each industry has three concrete use-case bullets.
- **Proof cards with the metric in the headline** ("…in 90 days", "…by 30%").
- A **dedicated trust and data-protection section**, not a footer afterthought.
- Restrained copy: no exclamation marks, no hype. It talks about control, ownership and cost.
- A rich **multi-column footer**, and a nav dropdown that includes a featured card.

### 2.3 How the two combine
- **The base theme is Linear dark.** The hero, services, process and final CTA sit on the dark canvas.
- **Three sections (Selected work, Industries, Trust) sit on Cohere-style light marble panels.** Each panel is inset 12–16px from the viewport edge and has 24–32px corner radius, so the page reads dark → light → dark. **This rhythm is the site's signature.**
- **Typography:** Cohere's scale for the hero and section titles; Linear's weights, tracking and grey hierarchy everywhere else.
- **Colour:** Linear's restraint (greys plus one accent), with Cohere's gradient as the single expressive element. Use it only in these places:
  - the hero glow
  - one highlighted word in the hero headline
  - the primary button's hover ring
  - the final CTA glow
  - the OG images

  Never use it on body text, and never let it cover more than about 5% of a screen.

---

## 3. Design tokens

Implement these as CSS variables, exposed through the Tailwind theme. No hex values may appear outside the token file.

### Dark canvas
```
--bg-0: #08090a          /* page */
--bg-1: #0f1011          /* raised section */
--bg-2: #141516          /* card */
--bg-3: #191a1b          /* card hover, inputs */
--border-subtle: rgb(255 255 255 / .06)
--border:        rgb(255 255 255 / .08)
--border-strong: rgb(255 255 255 / .14)
--text-1: #f7f8f8        /* headings, key phrases */
--text-2: #d0d6e0        /* body */
--text-3: #8a8f98        /* muted, captions */
--text-4: #62666d        /* decoration only: fails AA for body text */
```

### Light marble panels
```
--marble-0: #fafafa   --marble-1: #f5f5f5   --marble-2: #eeeeee
--sand-line: #d7cfc1
--ink-1: #17171c   --ink-2: #424242   --ink-3: #616161
```

### Accent
```
--accent: #7170ff          /* links, focus rings, active tab */
--accent-hover: #828fff
--accent-tint: rgb(113 112 255 / .12)
--signal-gradient: linear-gradient(78deg, #ff7759 0%, #7670c5 60%, #4c6ee6 90%)
--success: #3ccf91   --warning: #f2c94c   --danger: #eb5757   /* UI mockups only */
```
If `{{BRAND_COLOR}}` is set, replace `--accent` with it and re-tune the gradient around it. Keep everything else.

### Typography
- **Sans:** Inter (variable, through `next/font`). UI text 510, body 400, headings 590. Body tracking −0.011em.
- **Mono:** Geist Mono or JetBrains Mono, for eyebrows, labels, numbers inside mockups, and stats.

| Role | Size | Line height | Tracking |
|---|---|---|---|
| Display (hero) | `clamp(3.5rem, 7.5vw, 6rem)` | 1.0 | −0.025em |
| H2 | `clamp(2.25rem, 4vw, 3.5rem)` | 1.06 | −0.022em |
| H3 | 1.5rem | 1.33 | −0.012em |
| H4 | 1.25rem | 1.33 | −0.012em |
| Body large | 1.0625rem | 1.6 | −0.011em |
| Body | 0.9375rem | 1.6 | −0.011em |
| Small | 0.8125rem | 1.5 | −0.01em |
| Eyebrow | 0.75rem mono, uppercase | 1.4 | +0.08em |

Headings use `text-wrap: balance`. Paragraphs are at most 60ch wide.

### Shape and space
- **Radii:** 8px (inputs, chips), 12px (small cards), 16px (cards), 24px (panels, mockup frames), 9999px (buttons, badges).
- **Layout:** container max 1200px; text column 720px; 8px spacing grid; section padding 128px top and bottom on desktop, 80px on mobile.
- **Depth:**
  - On dark, no drop shadows: depth comes from surface steps, borders and an inner top highlight (`inset 0 1px 0 rgb(255 255 255 / .04)`).
  - On marble panels, a very soft shadow is allowed.
- **Noise:** a 2–3% noise overlay on the dark canvas, to stop banding in the gradient glows.
- **Buttons:**
  - Primary: `--text-1` background, `--bg-0` text, pill shape; gradient ring on hover.
  - Secondary: transparent with `--border-strong`; it brightens on hover.
  - On marble panels, invert both.

### Motion
```
--ease-out-quart: cubic-bezier(.165, .84, .44, 1)
--ease-out-expo:  cubic-bezier(.19, 1, .22, 1)
```
- **Hover:** 150–200ms.
- **Scroll reveals:** 600–800ms; opacity 0→1, translateY 16px→0, blur 6px→0. Stagger 60–80ms. Each element reveals only once.
- **Cards:** the border brightens, and a radial spotlight follows the cursor (accent at about 8% opacity).
- **Hero mockup:** starts tilted in perspective (rotateX about 12°) and flattens as the user scrolls.
- **Logo marquee:** 40s linear loop. It pauses on hover and has a visible pause button.
- **`prefers-reduced-motion`:** no transforms, no marquee movement, no auto-streaming log. Show final states instead.

---

## 4. Tech stack
- **Next.js** (latest stable, App Router), TypeScript in strict mode, server components by default.
- **Tailwind CSS v4**, with the section 3 tokens defined through `@theme`.
- **Motion** (`motion/react`) for reveals and scroll-linked effects; plain CSS for anything simpler.
- **Content:** case studies as MDX files in `/content/work`, with frontmatter validated by zod at build time.
- **Icons:** `lucide-react` at 1.5px stroke.
- **Contact form:** server action, zod validation, email via Resend, honeypot field, basic rate limit.
- **Booking:** a Cal.com embed if `{{BOOKING_URL}}` is set.
- **Deploy target:** Vercel. No CMS in v1.
- If you use Radix or shadcn primitives, restyle them completely; no default kit look may remain.

**Folder layout:**
- `components/ui`: primitives
- `components/sections`: page sections
- `components/mockups`: coded product UIs
- `lib/site-config.ts`: name, email, links, nav
- `content/work`: case studies

---

## 5. Site map and page specs

**Pages:** `/`, `/work`, `/work/[slug]`, `/services`, `/about`, `/contact`, `/privacy`, `404`, plus a dev-only `/styleguide`.

### 5.1 Global shell

**Announcement bar** (36px, `--bg-1`, hairline bottom border, mono small text):
- Text: "New: AI voice agents that answer and qualify inbound calls →"
- Dismissible; the dismissal is remembered in localStorage.

**Nav:**
- Sticky, 64px tall.
- Transparent at the top of the page. After 8px of scroll it becomes `--bg-0` at 80% opacity, with `backdrop-blur(12px)` and a hairline bottom border.
- **Left:** wordmark.
- **Centre:** Services, Work, Process, About.
  - *Services* opens a dropdown: the six services, each with an icon and a one-line description, plus a featured case-study card on the right.
  - *Process* is an anchor link to the home page section.
- **Right:** a "Contact" text link and a primary "Book a call" pill.
- **Mobile:** a full-screen sheet with large links and the CTA pinned to the bottom.

**Footer** (dark):
- **Top row:** large wordmark, one-line positioning, "Book a call" button, and a status line with a green dot: "Booking new projects for {{MONTH}}".
- **Columns:** Services, Work, Industries, Company, Legal.
- **Bottom row** (mono, `--text-3`): © year, email, LinkedIn / X / GitHub links.

### 5.2 Home: sections in order

1. **Hero** (dark)
   - **Badge pill above the headline:** "New · Voice agents →"
   - **H1:** a two-beat display line, with one word in the gradient (`background-clip: text`). Choose one and list the others in the README:
     - "Less busywork. More business."
     - "Your business. On autopilot."
     - "Your bottlenecks. Our software."
   - **Sub** (`--text-2`, 20px, max-width 560px): "We design and build AI agents, automations and custom software that take repetitive work off your team. Shipped in weeks, fully owned by you."
   - **CTAs:** primary "Book a free strategy call"; secondary "See our work →".
   - **Proof line** (mono, `--text-3`): "{{N}} systems shipped · {{N}} hours saved for clients every month · {{N}} weeks average to launch".
   - **Visual: an "operations console" mockup**, coded in HTML/CSS (not an image).
     - **Frame:** 24px radius with a hairline border, sitting on a blurred gradient glow.
     - **Left pane:** a list of workflows with status dots: Invoice intake, Lead qualification, Support triage, Weekly reporting.
     - **Centre pane:** a run log that streams a new line every 1.2s, for example:
       - "✓ Parsed 42 invoices from inbox"
       - "✓ Matched 39 to purchase orders"
       - "! 3 flagged for human review"
       - "✓ Synced to accounting system"
     - **Right pane:** KPIs with sparklines: "Hours saved this week 126 ↑", "Error rate 0.4%", "Cost per task $0.08".
     - **Accessibility:** mark the mockup `aria-hidden`, with an sr-only text summary.

2. **Trust strip.** "Trusted by teams at" followed by a `{{CLIENT_LOGOS}}` marquee. Logos are greyscale at 40% opacity and reach 100% on hover; include a pause button. **If there are no real logos, replace this with a 3-stat strip. Never invent logos.**

3. **Problem statement** (dark, centred, 2.5rem text in `--text-3`, key phrases highlighted in `--text-1`):
   > "Every growing business hits the same wall: copy-pasting between tools, reports built by hand, leads that go cold, inboxes nobody owns. We find where your team's hours go and build the software that gets them back."

4. **Services bento** (dark)
   - **Eyebrow:** WHAT WE BUILD
   - **H2:** "Six ways to buy back time. Each one built around your business."
   - **Grid:** 2 large cards and 4 small ones. Each card has a title, one sentence, a small **animated UI vignette** (not just an icon), and a link to `/services#slug`:
     - **AI agents and assistants:** a chat exchange with a "tool call" chip.
     - **Workflow automation:** a node graph with a pulse travelling between nodes.
     - **Document and data extraction:** an invoice whose fields highlight and fly into a table.
     - **Custom internal tools and dashboards:** a small dashboard with animated bars.
     - **Integrations and APIs:** generic app tiles connected by animated lines.
     - **Customer-facing chat and voice AI:** a waveform with a live transcript.

5. **Process** (dark, with a faint hairline grid in white at 6%: the dark version of Cohere's sand cells)
   - **Eyebrow:** HOW WE WORK
   - **H2:** "From bottleneck to shipped software. In weeks, not quarters."
   - **Four numbered steps**, each with a duration chip, a two-line description and mono deliverables:
     - 01 Discover (Week 1)
     - 02 Design (Week 2)
     - 03 Build (Weeks 3–6)
     - 04 Launch and improve (Ongoing)
   - **Layout:** horizontal on desktop, with a progress line that fills on scroll; vertical on mobile.

6. **Testimonial** (dark). One large quote from `{{TESTIMONIALS}}`, placed between feature sections as Linear does.

7. **Selected work** (light marble panel)
   - **Eyebrow:** SELECTED WORK
   - **H2:** "Real problems. Measurable results."
   - **Cards:** 3–4 case-study cards. Each has a 16:10 cover (a coded mockup or a screenshot), mono chips for industry and service, a **headline that leads with the metric** (for example "Cut invoice processing from 3 days to 4 hours"), and "Read case study →".
   - **Footer link:** "View all work →".

8. **Industries** (light marble panel, with sand hairline cell decoration)
   - **Eyebrow:** INDUSTRIES
   - **H2:** "Built around how your industry works."
   - **Tabs:** ARIA tabs, list on the left and content on the right. Each industry has **three concrete use-case bullets** and a link to a related case study.
   - **Default industries:**
     - E-commerce and retail
     - Professional services
     - Real estate
     - Healthcare clinics
     - Logistics
     - Finance and accounting

9. **Results** (dark). 3–4 large mono numbers with labels. Values come from inputs; otherwise they are marked placeholders.

10. **Trust and ownership** (light marble panel)
    - **Eyebrow:** TRUST
    - **H2:** "You own everything we build."
    - **Five cards:**
      - Your code and IP are yours.
      - Your data is never used to train models, and NDAs are standard.
      - Deploy in your cloud or ours.
      - A human approves anything risky.
      - Full documentation and handover.
    - **Only list a certification or compliance badge if it is in the inputs.**

11. **Ways to work with us** (dark). Three cards:
    - **Automation audit:** 1–2 weeks, fixed fee, delivers a roadmap with ROI estimates.
    - **Build:** a fixed-scope project.
    - **Partner:** a monthly retainer for continuous improvement.

    Show prices only if `{{PRICING}}` is provided.

12. **FAQ** (dark, accordion). Six to eight questions:
    - How long does a project take?
    - Do we need technical staff?
    - What does it cost?
    - Which AI models do you use?
    - What happens if something breaks?
    - Who owns the code?
    - How do you handle our data?
    - Can you work with the tools we already use?

13. **Final CTA** (dark, with a gradient glow rising from the bottom edge)
    - **Display H2:** "Ready to take the busywork off your team?"
    - **Sub:** "Tell us about the task that eats your week. In 30 minutes we'll show you what it would take to automate it, free."
    - **Buttons:** "Book a call" and "Email us".

### 5.3 `/work`
- H1 and a short intro.
- Filter chips (All, by service, by industry). Filtering is client-side and synced to the URL (`?service=`).
- A grid of the same case-study card used on the home page.

### 5.4 `/work/[slug]`: case-study template
- **Hero:** chips, a metric-led H1, the client name (or an anonymised descriptor such as "A UK logistics company"), and three result stats in a row.
- **Sticky sidebar on desktop:** Client, Industry, Services, Timeline, Stack (chips).
- **Body sections:** The problem → What we built → How it works (annotated UI mockup or flow diagram) → Results → Testimonial.
- **Bottom:** link to the next case study, then the final CTA.
- **Frontmatter schema:**
  ```
  title, slug, client, anonymised, industry, services[], summary,
  heroMetric, results[{value, label}], timeline, stack[],
  testimonial{quote, name, role}, cover, order, sample
  ```

### 5.5 `/services`
One anchored section per service:
- what it is
- three problems it solves
- example deliverables
- typical timeline
- related case studies

Use the same eyebrow → heading → sentence → link rhythm as the home page.

### 5.6 `/about`
- Mission paragraph.
- Team cards from `{{TEAM}}`.
- Four short principles (for example "Outcomes over output", "Boring technology where it wins", "You own it", "Ship, then improve").
- Closing CTA.

### 5.7 `/contact`
**Left column: form.**
- Fields: name, work email, company, website, "What would you like to automate?", budget range (select), timeline (select).
- Inline validation errors, an inline success state, a honeypot field and a rate limit.

**Right column:**
- `{{BOOKING_URL}}` embed.
- "What happens next" in three steps: we reply within one business day → 30-minute call → written proposal.

---

## 6. Copy rules
- **Voice:** confident, plain, concrete. Headlines are short declarative two-beat lines. No exclamation marks.
- **Banned words:** revolutionary, cutting-edge, leverage, synergy, unlock, seamless, game-changing, "harness the power", "in today's fast-paced world".
- **Lead with outcomes:** use numbers and named tasks (invoices, leads, support tickets, reports), not technology. Mention AI models only where it builds trust.
- **Audience:** write for a non-technical business owner, and explain any technical term in plain words.
- **Section formula:**
  - eyebrow: 3 words or fewer, uppercase mono
  - heading: 10 words or fewer
  - one sentence: 25 words or fewer
  - optional link

---

## 7. Content integrity
- **Never present invented content as real.** This covers clients, logos, testimonials, metrics and certifications.
- **Where an input is missing:**
  - Write clearly labelled sample content and set `sample: true` in its frontmatter.
  - Show a small "Sample" chip on those cards.
  - Mark the code with `// TODO(content)`.
  - List every placeholder in the README.
- **Don't reuse the references' assets.** That means no text, logos, illustrations, icons or proprietary fonts from Linear or Cohere (Cohere's Unica77 and CohereText and Linear's Berkeley Mono are licensed fonts).

---

## 8. Quality bar
- **Responsive:**
  - Check at 375, 768, 1024, 1280 and 1440+ px.
  - No horizontal scroll at any width.
  - Tap targets at least 44px.
- **Accessibility:**
  - WCAG 2.2 AA contrast; check `--text-3` on `--bg-0` and `--ink-3` on marble specifically.
  - Visible focus ring: 2px accent with 2px offset.
  - Nav, dropdown, tabs, accordion and filters all work by keyboard.
  - Skip link, semantic landmarks, alt text, and text equivalents for the decorative mockups.
  - Reduced motion supported.
- **Performance:**
  - Lighthouse 95 or higher in all four categories on mobile.
  - LCP under 2.0s and CLS under 0.05.
  - The hero mockup is HTML/CSS, not a large image.
  - Use `next/font` and `next/image` (AVIF/WebP).
  - Animation code is client-only and loaded only where needed.
- **SEO:**
  - Metadata for every page.
  - OG images generated with `next/og` using the gradient and the page title.
  - `sitemap.xml`, `robots.txt` and canonical URLs.
  - JSON-LD: Organization + ProfessionalService on the site, Article on case studies.
- **Analytics:** one component, ready for Plausible or Vercel Analytics, that fires `book_call_click` and `contact_submit` events.
- **Code:**
  - Tokens are defined in one place.
  - Site-wide strings live in `lib/site-config.ts`.
  - Components are small and typed; no dead code.

---

## 9. Work plan

Follow these steps in order.

1. **Scaffold:** set up the project, tokens, fonts and global styles. Add a `/styleguide` route showing colours, the type scale, buttons, badges, eyebrows and cards on both the dark and marble surfaces.
2. **Global shell:** announcement bar, nav (with dropdown and mobile sheet) and footer.
   **→ Checkpoint:** show me `/styleguide` and the shell, with screenshots if you have a browser tool, before going further.
3. **Home page:** build the sections in order, starting with the hero mockup.
   **→ Checkpoint:** show me the home page at desktop and mobile widths.
4. **Other pages:** `/work` (with 3–4 sample case studies, or the real ones from the inputs), the case-study template, `/services`, `/about`, `/contact`, `/privacy` and `404`.
5. **Integrations:** contact form with Resend, booking embed, SEO, OG images, analytics.
6. **QA pass:**
   - `npm run build` and lint pass with zero errors and warnings.
   - Every page checked at the widths in section 8.
   - A keyboard-only pass and a reduced-motion pass.
   - A Lighthouse run.
   - Fix everything you find.
7. **README** containing:
   - how to run and deploy
   - the env vars: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_BOOKING_URL`
   - every placeholder that still needs real content
   - the alternative hero headlines

If an input in section 0 is blank, don't stop to ask: use a marked placeholder, keep going, and list your open questions at the end.
