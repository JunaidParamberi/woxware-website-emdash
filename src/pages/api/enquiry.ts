import type { APIRoute } from "astro";
import { saveEnquiry } from "../../utils/enquiries";

export const prerender = false;

const EMAIL_RE = /^\S+@\S+\.\S+$/;
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

/** Home page form. Answers JSON to the page script, or redirects when JavaScript is off. */
async function handleForm(request: Request, redirect: (path: string, status: 303) => Response) {
	const wantsJson = request.headers.get("accept")?.includes("application/json");
	const fail = (error: string, status: number) => (wantsJson ? json({ ok: false, error }, status) : new Response(error, { status }));
	const done = () => (wantsJson ? json({ ok: true }) : redirect("/thank-you?from=enquiry", 303));

	let form: FormData;
	try {
		form = await request.formData();
	} catch {
		return fail("That did not send. Please try again.", 400);
	}
	const f = (k: string) => {
		const v = form.get(k);
		return typeof v === "string" ? v.trim() : "";
	};

	if (f("website")) return done(); // honeypot: silently accept bots
	if (!f("name")) return fail("Please add your name.", 400);
	if (!EMAIL_RE.test(f("email"))) return fail("Please check your email address.", 400);
	if (!f("job")) return fail("Please tell us which job to look at first.", 400);

	const ok = await saveEnquiry({
		name: f("name"),
		company: f("company"),
		email: f("email"),
		phone: "",
		size: f("size"),
		needs: "",
		message: f("job"),
	});
	return ok ? done() : fail("We could not save that. Please try again in a few minutes.", 500);
}

/** Home page form (form data) and chat assistant (JSON). Same storage as /contact (D1 `enquiries`). */
export const POST: APIRoute = async ({ request, redirect }) => {
	if (!request.headers.get("content-type")?.includes("application/json")) return handleForm(request, redirect);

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
