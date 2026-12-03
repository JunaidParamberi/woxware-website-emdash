/**
 * DOM renderer for the chat assistant. Works on the markup from ChatShell.astro.
 * All visitor text is written with textContent (never innerHTML).
 */
import { createEngine, STEPS, type Answers, type ChatEngine, type ChatState, type StepKey } from "./engine";

const AVATAR = "/media/octobot.svg";
const CHECK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] {
	const n = document.createElement(tag);
	if (cls) n.className = cls;
	if (text != null) n.textContent = text;
	return n;
}

/** appendChild-based append (Workers types shadow the DOM's Element.append signature). */
function add(parent: Node, ...kids: (Node | string)[]): void {
	for (const k of kids) parent.appendChild(typeof k === "string" ? document.createTextNode(k) : k);
}

function avatar(): HTMLElement {
	const w = el("span", "wx-av");
	const img = el("img");
	img.src = AVATAR;
	img.alt = "";
	img.width = 28;
	img.height = 25;
	add(w, img);
	return w;
}

function prefillFromQuery(): Answers {
	const q = new URLSearchParams(location.search);
	const out: Answers = {};
	for (const k of ["name", "email", "size"] as StepKey[]) {
		const v = q.get(k)?.trim();
		if (v) out[k] = v.slice(0, 200);
	}
	return out;
}

async function submitEnquiry(root: HTMLElement, answers: Record<StepKey, string>): Promise<boolean> {
	const hp = root.querySelector<HTMLInputElement>("[data-chat-hp]")?.value ?? "";
	try {
		const res = await fetch("/api/enquiry", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({ ...answers, website: hp }),
		});
		if (!res.ok) return false;
		const data = (await res.json()) as { ok?: boolean };
		return data.ok === true;
	} catch {
		return false;
	}
}

/** Boot the assistant inside a ChatShell root. Returns the engine. */
export function mountChat(root: HTMLElement): ChatEngine {
	const variant = root.dataset.variant === "page" ? "page" : "widget";
	const engine = createEngine({
		replyTime: root.dataset.replyTime,
		prefill: variant === "page" ? prefillFromQuery() : undefined,
		submit: (a) => submitEnquiry(root, a),
	});

	const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel);
	const scroll = $<HTMLElement>("[data-chat-scroll]")!;
	const log = $<HTMLElement>("[data-chat-log]")!;
	const chips = $<HTMLElement>("[data-chat-chips]")!;
	const compose = $<HTMLFormElement>("[data-chat-compose]")!;
	const input = $<HTMLInputElement>("[data-chat-input]")!;
	const fieldsHost = document.querySelector<HTMLElement>("[data-chat-fields]");

	const typing = el("div", "wx-typing");
	typing.setAttribute("aria-label", "Assistant is typing");
	typing.hidden = true;
	const dots = el("div", "wx-bubble");
	dots.innerHTML = "<i></i><i></i><i></i>";
	add(typing, avatar(), dots);

	let rendered = 0;
	let firstPaint = true;

	function summaryCard(s: ChatState): HTMLElement {
		const card = el("div", "wx-summary");
		add(card, el("div", "wx-summary-h", "// your enquiry"));
		for (const st of STEPS) {
			const r = el("div", "wx-summary-r");
			add(r, el("span", "", st.label), el("span", "", s.answers[st.key] || "—"));
			add(card, r);
		}
		const actions = el("div", "wx-summary-a");
		actions.dataset.summaryActions = "";
		const send = el("button", "wx-btn", "Send to the team");
		send.type = "button";
		send.addEventListener("click", () => engine.confirm());
		const again = el("button", "wx-btn-ghost", "Start over");
		again.type = "button";
		again.addEventListener("click", () => {
			engine.restart();
			input.focus();
		});
		add(actions, send, again);
		add(card, actions);
		return card;
	}

	function renderLog(s: ChatState) {
		if (s.log.length < rendered) {
			log.replaceChildren();
			rendered = 0;
		}
		typing.remove();
		for (let i = rendered; i < s.log.length; i++) {
			const m = s.log[i];
			if (m.from === "me") add(log, el("div", "wx-me", m.text));
			else if (m.from === "summary") add(log, summaryCard(s));
			else {
				const row = el("div", "wx-row");
				if (variant === "page") add(row, avatar());
				add(row, el("div", "wx-bubble", m.text));
				add(log, row);
			}
		}
		rendered = s.log.length;
		// In the page variant, only the last bot bubble of a run shows the avatar.
		if (variant === "page") {
			const kids = [...log.children];
			kids.forEach((k, i) => {
				const av = k.querySelector<HTMLElement>(":scope > .wx-av");
				if (av) av.style.visibility = kids[i + 1]?.classList.contains("wx-row") || (i === kids.length - 1 && s.typing) ? "hidden" : "";
			});
		}
		// Only the newest summary card keeps its buttons, and only until sent.
		const actions = [...log.querySelectorAll<HTMLElement>("[data-summary-actions]")];
		actions.forEach((a, i) => (a.hidden = i !== actions.length - 1 || s.sent || s.step < STEPS.length || s.typing));
		typing.hidden = !s.typing;
		add(log, typing);
		if (firstPaint) {
			const prev = scroll.style.scrollBehavior;
			scroll.style.scrollBehavior = "auto";
			scroll.scrollTop = scroll.scrollHeight;
			scroll.style.scrollBehavior = prev;
			firstPaint = false;
		} else scroll.scrollTop = scroll.scrollHeight;
	}

	function renderChips(s: ChatState) {
		const focusedOpt = (document.activeElement as HTMLElement | null)?.dataset?.opt;
		chips.replaceChildren();
		const st = STEPS[s.step];
		if (!st || s.typing) return;
		for (const o of st.options ?? []) {
			const b = el("button", "wx-chip");
			b.type = "button";
			b.dataset.opt = o;
			if (st.kind === "multi") {
				const on = s.picked.includes(o);
				b.setAttribute("aria-pressed", String(on));
				if (on) b.insertAdjacentHTML("afterbegin", CHECK);
				add(b, o);
				b.addEventListener("click", () => engine.toggle(o));
			} else {
				b.textContent = o;
				b.addEventListener("click", () => engine.answer(o));
			}
			add(chips, b);
		}
		if (st.kind === "multi" && s.picked.length) {
			const go = el("button", "wx-chip wx-chip--go", "Continue →");
			go.type = "button";
			go.dataset.opt = "__go";
			go.addEventListener("click", () => engine.continueMulti());
			add(chips, go);
		}
		if (st.skip) {
			const sk = el("button", "wx-chip wx-chip--skip", "Skip");
			sk.type = "button";
			sk.dataset.opt = "__skip";
			sk.addEventListener("click", () => engine.skip());
			add(chips, sk);
		}
		if (focusedOpt) chips.querySelector<HTMLElement>(`[data-opt="${CSS.escape(focusedOpt)}"]`)?.focus();
	}

	function renderInput(s: ChatState) {
		const st = STEPS[s.step];
		input.placeholder = st ? st.ph : s.sent ? "Anything else? Bring it to the call." : "Or type something to add…";
		input.type = st?.type === "email" ? "email" : st?.type === "tel" ? "tel" : "text";
		input.autocomplete = st?.key === "name" ? "name" : st?.key === "email" ? "email" : st?.key === "phone" ? "tel" : st?.key === "company" ? "organization" : "off";
	}

	function renderProgress(s: ChatState) {
		const done = STEPS.filter((x) => x.key in s.answers).length;
		const pct = `${Math.round((done / STEPS.length) * 100)}%`;
		document.querySelectorAll<HTMLElement>("[data-chat-count]").forEach((n) => (n.textContent = String(done)));
		document.querySelectorAll<HTMLElement>("[data-chat-bar]").forEach((n) => (n.style.width = pct));
		if (!fieldsHost) return;
		fieldsHost.replaceChildren(
			...STEPS.map((x, i) => {
				const has = x.key in s.answers;
				const now = !has && i === s.step;
				const row = el("div", `wx-field${has ? " is-done" : now ? " is-now" : ""}`);
				const body = el("div");
				add(body, el("small", "", x.label), el("span", "", has ? s.answers[x.key] || "Skipped" : now ? "Asking now…" : "Waiting"));
				add(row, el("b"), body);
				return row;
			}),
		);
	}

	function render(s: ChatState) {
		renderLog(s);
		renderChips(s);
		renderInput(s);
		renderProgress(s);
	}

	compose.addEventListener("submit", (e) => {
		e.preventDefault();
		const v = input.value.trim();
		if (!v || engine.state().typing) return;
		engine.answer(v);
		input.value = "";
	});
	root.querySelectorAll<HTMLElement>("[data-chat-restart]").forEach((b) =>
		b.addEventListener("click", () => {
			engine.restart();
			input.focus();
		}),
	);

	engine.subscribe(render);
	render(engine.state());
	root.dataset.chatReady = "";
	return engine;
}
