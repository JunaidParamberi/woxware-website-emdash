# Chat assistant (contact page + site-wide bubble) — design

Date: 2026-12-03 · Branch: `feat/chat-assistant`
Approved mockups: canvas "Woxware chat assistant options" — option **A (split console)** for `/contact`, option **C/D (floating bubble)** for every other page.

## Intent

Replace the contact form with a guided chat assistant that collects the same lead details conversationally, and offer the same assistant from a floating bubble on every page. There is **no AI behind it yet**: the conversation is scripted. It must be built so a real LLM can later replace the scripted replies without changing the UI.

## Goals

- `/contact`: chat panel (left) + live "your enquiry" card with 0/7 progress and "what happens next" (right), as in mockup A.
- Every other page: bottom-right launcher ("Ask Woxware" pill on desktop, round octobot button on mobile) opening a 400px panel (desktop) / bottom sheet (mobile ≤640px).
- Collect the existing 7 fields: needs (multi), team size (single), how the business runs today, name, company (skippable), email (validated), phone/WhatsApp (skippable).
- Summary card with "Send to the team" — nothing is stored until the visitor confirms.
- Leads land in the existing D1 `enquiries` table via `saveEnquiry()`.

## Non-goals

- No LLM / AI provider integration now.
- No admin UI for enquiries (still viewed via wrangler, as today).
- No email notification (unchanged from today).

## Anti-goals

- Heavy JS on every page (no React/framework for the public widget).
- Losing leads: no-JS visitors and chat failures must still have a way to send an enquiry.
- Fake-AI claims: copy says "assistant", never claims to be AI.

## Approaches considered

1. **Plain TypeScript engine + DOM renderer (chosen).** ~7 KB, one engine shared by both surfaces. More hand-written DOM code.
2. React island. Faster to port from the canvas, but ~45 KB extra JS on every page for the bubble. Rejected for weight; the public site is plain Astro.

## Design

**Engine** — `src/chat/engine.ts`: framework-free state machine. Holds `STEPS` (key, label, kind `multi|single|text`, options, skippable, question, placeholder), `answers`, `step`, `log`. API: `answer(value)`, `toggle(option)`, `skip()`, `confirm()`, `restart()`, `subscribe(fn)`. Bot replies come from one function `nextReply(state, lastAnswer) → string[]` — the single seam an LLM replaces later. Simulated typing delay ~700 ms. State persisted to `sessionStorage` (key `wx-chat`) so the conversation survives page navigation and is shared by bubble and contact page.

**Renderer** — `src/chat/render.ts`: draws log, typing dots, chips, Continue/Skip, input, summary card, progress, and (contact variant) the enquiry card. Takes a root element + variant `"page" | "widget"`. `role="log" aria-live="polite"`, real buttons, labelled input, Escape closes the widget, focus moves to the input on open and back to the launcher on close.

**Components**
- `src/components/ChatPanel.astro` — contact page markup (mockup A). Server-renders the existing form inside a `<noscript>`-equivalent fallback: the form is in the HTML and hidden once JS boots; "Prefer a form?" toggles between chat and that form. The existing POST handler in `contact.astro` stays as the form path.
- `src/components/ChatWidget.astro` — launcher + panel, included once in `Base.astro`, not rendered on `/contact`. Panel JS loads on first click (dynamic import) so idle cost is only the button.

**Submission** — `src/pages/api/enquiry.ts` (POST JSON): validates name + email, honeypot field `website`, length limits as `saveEnquiry` already applies; returns `{ ok }`. On failure the bot says so and offers the email/WhatsApp from `getCompany()` plus the form.

**Prefill** — `/contact?name=&email=&size=` pre-answers those steps (skips their questions).

**Copy** — as in the mockups; reply time from `company.replyTime`.

**Styling** — site tokens from `theme.css` (`--lime`, `--surface`, `--surface-2`, `--line`, fonts). Octobot avatar `/media/octobot.svg`.

## Constraints

- Server-rendered Astro on Cloudflare Workers; D1 binding `DB`.
- Must not reintroduce mobile horizontal overflow (verify at 390px).
- Reduced-motion: disable typing bounce and pop animations.

## Left to the builder

Exact file split inside `src/chat/`, CSS organisation, animation timings, chip scrolling on narrow widths.
