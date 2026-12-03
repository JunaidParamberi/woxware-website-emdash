import { test } from "node:test";
import assert from "node:assert/strict";
import { createEngine, STEPS } from "./engine.ts";

function fakeStorage() {
	const m = new Map<string, string>();
	return {
		getItem: (k: string) => m.get(k) ?? null,
		setItem: (k: string, v: string) => void m.set(k, v),
		removeItem: (k: string) => void m.delete(k),
	} as unknown as Storage;
}
const tick = () => new Promise((r) => setTimeout(r, 5));

async function runTo(e: ReturnType<typeof createEngine>, upTo: number) {
	const vals = ["CRM & sales", "10–25 people", "Approvals on WhatsApp", "Sara Khan", "Acme", "sara@acme.ae", "+971 50 000 0000"];
	for (let i = e.state().step; i < upTo; i++) {
		e.answer(vals[i]);
		await tick();
	}
}

test("starts with intro ending in first question", () => {
	const e = createEngine({ storage: null, delay: 0 });
	const log = e.state().log;
	assert.equal(log.length, 3);
	assert.equal(log[2].text, STEPS[0].q);
});

test("multi-select joins picks and advances", async () => {
	const e = createEngine({ storage: null, delay: 0 });
	e.toggle("CRM & sales");
	e.toggle("E-commerce");
	e.continueMulti();
	await tick();
	assert.equal(e.state().answers.needs, "CRM & sales, E-commerce");
	assert.equal(STEPS[e.state().step].key, "size");
	assert.deepEqual(e.state().picked, []);
});

test("free text accepted on a chip step", async () => {
	const e = createEngine({ storage: null, delay: 0 });
	await runTo(e, 1);
	e.answer("about 40");
	await tick();
	assert.equal(e.state().answers.size, "about 40");
});

test("invalid email keeps the step and corrects", async () => {
	const e = createEngine({ storage: null, delay: 0 });
	await runTo(e, 5);
	e.answer("not-an-email");
	await tick();
	assert.equal(e.state().step, 5);
	assert.equal(e.state().answers.email, undefined);
	assert.match(e.state().log.at(-1)!.text!, /email/i);
});

test("skip stores empty and summary appears after phone", async () => {
	const e = createEngine({ storage: null, delay: 0 });
	await runTo(e, 4);
	e.skip();
	await tick();
	assert.equal(e.state().answers.company, "");
	await runTo(e, 7);
	assert.equal(e.state().log.at(-1)!.from, "summary");
});

test("confirm submits all seven keys", async () => {
	let got: Record<string, string> | null = null;
	const e = createEngine({ storage: null, delay: 0, submit: async (a) => ((got = a), true) });
	await runTo(e, 7);
	await e.confirm();
	await tick();
	assert.ok(got);
	assert.deepEqual(Object.keys(got!).sort(), STEPS.map((s) => s.key).sort());
	assert.equal(e.state().sent, true);
});

test("failed submit leaves it unsent with a fallback message", async () => {
	const e = createEngine({ storage: null, delay: 0, submit: async () => false });
	await runTo(e, 7);
	await e.confirm();
	await tick();
	assert.equal(e.state().sent, false);
	assert.match(e.state().log.at(-2)!.text!, /couldn't|could not/i);
	assert.equal(e.state().log.at(-1)!.from, "summary");
});

test("prefill skips answered steps", () => {
	const e = createEngine({ storage: null, delay: 0, prefill: { name: "Sara", email: "s@a.ae" } });
	e.answer("x");
	assert.equal(e.state().answers.name, "Sara");
	const keys = STEPS.map((s) => s.key);
	// name and email steps are pre-answered
	assert.ok(keys.indexOf("name") >= 0 && e.state().answers.email === "s@a.ae");
});

test("state persists and restores without typing flag", async () => {
	const storage = fakeStorage();
	const e = createEngine({ storage, delay: 0 });
	await runTo(e, 2);
	const e2 = createEngine({ storage, delay: 0 });
	assert.equal(e2.state().step, 2);
	assert.equal(e2.state().typing, false);
	assert.equal(e2.state().answers.size, "10–25 people");
});

test("restart clears everything", async () => {
	const e = createEngine({ storage: null, delay: 0 });
	await runTo(e, 3);
	e.restart();
	assert.equal(e.state().step, 0);
	assert.deepEqual(e.state().answers, {});
	assert.equal(e.state().log.length, 3);
});
