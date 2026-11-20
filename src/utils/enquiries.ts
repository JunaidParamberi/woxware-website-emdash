/**
 * Stores contact-form enquiries in the site's D1 database (table `enquiries`).
 * View them with:  npx wrangler d1 execute <db> --remote --command "SELECT * FROM enquiries ORDER BY created_at DESC"
 * To also get an email per enquiry, add Cloudflare Email Routing / a mail API call here.
 */
import { env } from "cloudflare:workers";

export interface Enquiry {
	name: string;
	company: string;
	email: string;
	phone: string;
	size: string;
	needs: string;
	message: string;
}

export async function saveEnquiry(e: Enquiry): Promise<boolean> {
	try {
		const db = (env as any).DB as D1Database | undefined;
		if (!db) return false;
		await db
			.prepare(
				`CREATE TABLE IF NOT EXISTS enquiries (
					id INTEGER PRIMARY KEY AUTOINCREMENT,
					created_at TEXT NOT NULL DEFAULT (datetime('now')),
					name TEXT, company TEXT, email TEXT, phone TEXT, size TEXT, needs TEXT, message TEXT
				)`,
			)
			.run();
		await db
			.prepare("INSERT INTO enquiries (name, company, email, phone, size, needs, message) VALUES (?, ?, ?, ?, ?, ?, ?)")
			.bind(e.name.slice(0, 200), e.company.slice(0, 200), e.email.slice(0, 200), e.phone.slice(0, 60), e.size.slice(0, 60), e.needs.slice(0, 500), e.message.slice(0, 5000))
			.run();
		return true;
	} catch (err) {
		console.error("saveEnquiry failed", err);
		return false;
	}
}
