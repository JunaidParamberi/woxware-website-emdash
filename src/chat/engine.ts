/**
 * Woxware chat assistant engine — framework-free state machine shared by the
 * contact-page chat and the floating widget.
 *
 * The conversation is scripted today. `nextReply()` is the single seam where a
 * real LLM can later produce the assistant's lines; everything else (steps,
 * validation, persistence, submission) stays as is.
 */

export type StepKey = "needs" | "size" | "message" | "name" | "company" | "email" | "phone";

export interface Step {
	key: StepKey;
	label: string;
	kind: "multi" | "single" | "text";
	options?: string[];
	skip?: boolean;
	q: string;
	ph: string;
	type?: string;
}

export type Answers = Partial<Record<StepKey, string>>;

export interface LogEntry {
	from: "bot" | "me" | "summary";
	text?: string;
}

export interface ChatState {
	step: number;
	answers: Answers;
	picked: string[];
	log: LogEntry[];
	typing: boolean;
	sent: boolean;
}

export const NEEDS = ["Workflows & approvals", "CRM & sales", "Replacing Microsoft / Zoho", "E-commerce", "Automation & AI", "A custom app"];
export const SIZES = ["Under 10 people", "10–25 people", "25–50 people", "50–200 people", "200+ people"];

export const STEPS: Step[] = [
	{ key: "needs", label: "Needs", kind: "multi", options: NEEDS, q: "First, what would you like help with? Pick all that apply.", ph: "Or describe it in your own words…" },
	{ key: "size", label: "Team size", kind: "single", options: SIZES, q: "How big is the team?", ph: "Or type a number…" },
	{ key: "message", label: "How it runs today", kind: "text", q: "In a sentence or two: how does the business run today, and what isn't working?", ph: "e.g. Approvals happen on WhatsApp, sales live in Excel…" },
	{ key: "name", label: "Name", kind: "text", q: "Who am I speaking with?", ph: "Your full name" },
	{ key: "company", label: "Company", kind: "text", skip: true, q: "And the company name?", ph: "Company name" },
	{ key: "email", label: "Work email", kind: "text", type: "email", q: "Where should the team reach you? A work email works best.", ph: "name@company.com" },
	{ key: "phone", label: "Phone / WhatsApp", kind: "text", type: "tel", skip: true, q: "Phone or WhatsApp, if you'd like a faster reply.", ph: "+971" },
];

export const EMAIL_RE = /^\S+@\S+\.\S+$/;
const STORE_KEY = "wx-chat";

export interface EngineOptions {
	storage?: Storage | null;
	delay?: number;
	prefill?: Answers;
	submit?: (answers: Record<StepKey, string>) => Promise<boolean>;
	replyTime?: string;
}

function firstOpen(answers: Answers, from: number): number {
	let i = from;
	while (i < STEPS.length && STEPS[i].key in answers) i++;
	return i;
}

function intro(step: number): LogEntry[] {
	const lines: LogEntry[] = [
		{ from: "bot", text: "Hi, I'm the Woxware assistant." },
		{ from: "bot", text: "A few quick questions and our team will arrive at your consultation already knowing how your business runs. About a minute." },
	];
	if (step < STEPS.length) lines.push({ from: "bot", text: STEPS[step].q });
	else lines.push({ from: "bot", text: "Here's what I'll pass to the team. Look right?" }, { from: "summary" });
	return lines;
}

/** The assistant's next lines after the visitor answered `key` with `value`. LLM seam. */
export function nextReply(state: ChatState, key: StepKey | null, value: string): string[] {
	const lines: string[] = [];
	if (key === "needs") lines.push("Good, that's our bread and butter.");
	if (key === "message" && value) lines.push("That's useful. It's exactly what we'll map on the call.");
	if (key === "name" && value) lines.push(`Nice to meet you, ${value.split(/\s+/)[0]}.`);
	if (state.step < STEPS.length) lines.push(STEPS[state.step].q);
	else lines.push("Here's what I'll pass to the team. Look right?");
	return lines;
}

export function createEngine(opts: EngineOptions = {}) {
	const storage = opts.storage === undefined ? (typeof sessionStorage !== "undefined" ? sessionStorage : null) : opts.storage;
	const delay = opts.delay ?? 700;
	const replyTime = opts.replyTime || "one working day";
	const subs = new Set<(s: ChatState) => void>();
	let timer: ReturnType<typeof setTimeout> | undefined;

	function fresh(prefill: Answers = {}): ChatState {
		const answers: Answers = {};
		for (const s of STEPS) {
			const v = prefill[s.key];
			if (v && (s.key !== "email" || EMAIL_RE.test(v))) answers[s.key] = v;
		}
		const step = firstOpen(answers, 0);
		return { step, answers, picked: [], log: intro(step), typing: false, sent: false };
	}

	function load(): ChatState | null {
		try {
			const raw = storage?.getItem(STORE_KEY);
			if (!raw) return null;
			const s = JSON.parse(raw) as ChatState;
			if (typeof s.step !== "number" || !Array.isArray(s.log)) return null;
			s.typing = false;
			s.picked = s.picked ?? [];
			return s;
		} catch {
			return null;
		}
	}

	let state: ChatState = load() ?? fresh(opts.prefill);

	function set(patch: Partial<ChatState>) {
		state = { ...state, ...patch };
		try {
			storage?.setItem(STORE_KEY, JSON.stringify({ ...state, typing: false }));
		} catch {
			/* storage full or blocked: chat still works in memory */
		}
		subs.forEach((fn) => fn(state));
	}

	function botSay(lines: string[], extra: LogEntry[] = [], patch: Partial<ChatState> = {}) {
		const run = () => set({ ...patch, typing: false, log: [...state.log, ...lines.map((text) => ({ from: "bot" as const, text })), ...extra] });
		clearTimeout(timer);
		if (delay <= 0) run();
		else timer = setTimeout(run, delay);
	}

	function answer(value: string, shown?: string) {
		if (state.typing) return;
		const v = value.trim();
		const display = shown ?? v;
		const log: LogEntry[] = [...state.log, { from: "me", text: display }];

		if (state.step >= STEPS.length) {
			if (!v) return;
			if (state.sent) {
				set({ log, typing: true });
				botSay(["Thanks. Your enquiry is already with the team, so bring that up on the call and we'll cover it."]);
				return;
			}
			const message = [state.answers.message, v].filter(Boolean).join("\n\n");
			set({ log, typing: true, answers: { ...state.answers, message } });
			botSay(["Added to your enquiry. Press “Send to the team” when you're ready."], [{ from: "summary" }]);
			return;
		}

		const st = STEPS[state.step];
		if (!v && !st.skip) return;
		if (st.key === "email" && !EMAIL_RE.test(v)) {
			set({ log, typing: true });
			botSay(["That doesn't look like an email address. Mind checking it?"]);
			return;
		}
		const answers = { ...state.answers, [st.key]: v };
		const step = firstOpen(answers, state.step + 1);
		set({ log, answers, step, picked: [], typing: true });
		const done = step >= STEPS.length;
		botSay(nextReply(state, st.key, v), done ? [{ from: "summary" }] : []);
	}

	return {
		state: () => state,
		subscribe(fn: (s: ChatState) => void) {
			subs.add(fn);
			return () => void subs.delete(fn);
		},
		answer,
		toggle(opt: string) {
			const picked = state.picked.includes(opt) ? state.picked.filter((p) => p !== opt) : [...state.picked, opt];
			set({ picked });
		},
		continueMulti() {
			if (!state.picked.length) return;
			answer(state.picked.join(", "));
		},
		skip() {
			const st = STEPS[state.step];
			if (st?.skip) answer("", "Skip");
		},
		async confirm() {
			if (state.typing || state.sent || state.step < STEPS.length) return;
			set({ log: [...state.log, { from: "me", text: "Send it to the team" }], typing: true });
			const all = Object.fromEntries(STEPS.map((s) => [s.key, state.answers[s.key] ?? ""])) as Record<StepKey, string>;
			let ok = false;
			try {
				ok = opts.submit ? await opts.submit(all) : false;
			} catch {
				ok = false;
			}
			if (ok) {
				botSay([`Done. It's with the team, and we'll reply within ${replyTime} to set up a call that suits you.`, "Talk soon."], [], { sent: true });
			} else {
				botSay(["Sorry, I couldn't send that just now. Please try again in a moment, or reach us directly."], [{ from: "summary" }]);
			}
		},
		restart() {
			clearTimeout(timer);
			set(fresh(opts.prefill));
		},
		destroy() {
			clearTimeout(timer);
			subs.clear();
		},
	};
}

export type ChatEngine = ReturnType<typeof createEngine>;
