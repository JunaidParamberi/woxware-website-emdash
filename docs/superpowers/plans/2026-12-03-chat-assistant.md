# Chat Assistant Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Scripted chat assistant replacing the contact form on `/contact` (layout A) plus a floating bubble on every other page.

**Architecture:** Framework-free engine (`src/chat/engine.ts`) owns steps/answers/log and emits state to subscribers; a DOM renderer (`src/chat/render.ts`) draws it into a "page" or "widget" root. Leads POST to `/api/enquiry` → existing `saveEnquiry()`.

**Tech Stack:** Astro 7 SSR on Cloudflare Workers, D1, TypeScript, `node --test` (Node 26 native type stripping).

**Spec:** `docs/superpowers/specs/2026-12-03-chat-assistant-design.md`

## Global Constraints

- No framework JS on public pages; widget panel code loaded via dynamic import on first click.
- Copy says "assistant", never "AI".
- Fields: `needs, size, message, name, company, email, phone`; `company` and `phone` skippable; email must match `/^\S+@\S+\.\S+$/`.
- Nothing stored until visitor presses "Send to the team".
- sessionStorage key `wx-chat`; widget not rendered on `/contact`.
- `prefers-reduced-motion: reduce` disables chat animations.
- No horizontal overflow at 390px.

## Review Focus

- Visitor reloads mid-chat → conversation restored from `wx-chat`, typing flag cleared (test in Task 1).
- Typing free text on a chip step (e.g. "about 40") → accepted as that answer (test in Task 1).
- Invalid email → stays on email step with a correction message (test in Task 1).
- API down / returns `ok:false` → bot shows fallback contact, summary stays confirmable (Task 3 manual check).
- Honeypot filled / missing name or email → API rejects or silently accepts bots, never writes junk (test in Task 2).

---

### Task 1: Chat engine

**Files:** Create `src/chat/engine.ts`, Test `src/chat/engine.test.ts`

**Interfaces — Produces:**
- `type StepKey = "needs"|"size"|"message"|"name"|"company"|"email"|"phone"`
- `STEPS: Step[]` (`{key,label,kind:"multi"|"single"|"text",options?,skip?,q,ph}`)
- `interface ChatState { step:number; answers:Partial<Record<StepKey,string>>; picked:string[]; log:{from:"bot"|"me"|"summary";text?:string}[]; typing:boolean; sent:boolean }`
- `createEngine(opts?:{storage?:Storage|null; delay?:number; prefill?:Partial<Record<StepKey,string>>; submit?:(a:Record<StepKey,string>)=>Promise<boolean>; replyTime?:string}) → { state():ChatState; subscribe(fn):()=>void; answer(v:string,shown?:string); toggle(opt:string); continueMulti(); skip(); confirm():Promise<void>; restart() }`
- `nextReply(state, key:StepKey|null, value:string): string[]` — the LLM seam.

- [ ] Tests (delay 0, storage null): starts with 3 bot lines ending in STEPS[0].q; `toggle`×2 + `continueMulti` records joined needs and advances to `size`; free text on `size` accepted; invalid email keeps step 5 and adds a bot line; skip on company stores `""`; after phone, log ends with `{from:"summary"}`; `confirm` calls submit with all 7 keys and sets `sent`; prefill `{name,email}` skips those steps; state persisted and restored via a fake Storage with `typing:false`.
- [ ] Run `node --test src/chat/` → FAIL; implement; → PASS; commit.

### Task 2: Enquiry API

**Files:** Create `src/pages/api/enquiry.ts`; Modify none.

- [ ] `POST` JSON `{name,company,email,phone,size,needs,message,website}` → `website` non-empty ⇒ `{ok:true}` without saving; missing name or invalid email ⇒ 400 `{ok:false}`; else `saveEnquiry` ⇒ `{ok}`. `export const prerender = false`.
- [ ] Verify with dev server curl: valid → `{"ok":true}`, missing email → 400. Commit.

### Task 3: Renderer + contact page (layout A)

**Files:** Create `src/chat/render.ts`, `src/chat/chat.css`, `src/components/ChatPanel.astro`; Modify `src/pages/contact.astro`.

- **Consumes:** `createEngine`, `STEPS`.
- **Produces:** `mount(root:HTMLElement, opts:{variant:"page"|"widget"; engine}): () => void`.
- [ ] `ChatPanel.astro` renders mockup A markup shell (header, log, chips, input, enquiry card, next-steps) plus the existing form (hidden when `[data-chat-ready]`); "Prefer a form?" toggles. Script boots engine with prefill from query string, `replyTime` from data attribute, `submit` → fetch `/api/enquiry`.
- [ ] `contact.astro` keeps POST handler/thank-you state; replaces form column with `ChatPanel`.
- [ ] Verify in browser at 1440 and 390: full conversation, summary, send stores row (`wrangler d1 ... SELECT` locally), no overflow. Commit.

### Task 4: Floating widget

**Files:** Create `src/components/ChatWidget.astro`; Modify `src/layouts/Base.astro`.

- [ ] Launcher button (pill desktop / round ≤640px), `aria-expanded`, panel 400×620 desktop, bottom sheet mobile; first click dynamic-imports `render.ts`+`engine.ts`; Escape closes; focus to input on open, back to launcher on close; "open full chat" link to `/contact`. Not rendered when `Astro.url.pathname` starts with `/contact`.
- [ ] Verify: open on home, answer 2 steps, navigate to `/pricing`, reopen → conversation kept; `/contact` shows same conversation in page chat. `npm run build` passes. Commit.
