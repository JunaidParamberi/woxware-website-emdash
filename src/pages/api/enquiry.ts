import type { APIRoute } from "astro";
import { saveEnquiry } from "../../utils/enquiries";

export const prerender = false;

const EMAIL_RE = /^\S+@\S+\.\S+$/;
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

/** Chat assistant submissions. Same storage as the contact form (D1 `enquiries`). */
export const POST: APIRoute = async ({ request }) => {
	let data: Record<string, unknown>;
	try {
		data = (await request.json()) as Record<string, unknown>;
	} catch {
		return json({ ok: false, error: "bad_request" }, 400);
	}
	const s = (k: string) => (typeof data[k] === "string" ? (data[k] as string).trim() : "");

	if (s("website")) return json({ ok: true }); // honeypot: silently accept bots
	if (!s("name") || !EMAIL_RE.test(s("email"))) return json({ ok: false, error: "missing_fields" }, 400);

	const ok = await saveEnquiry({
		name: s("name"),
		company: s("company"),
		email: s("email"),
		phone: s("phone"),
		size: s("size"),
		needs: s("needs"),
		message: s("message"),
	});
	return json({ ok }, ok ? 200 : 500);
};
