import { getEmDashEntry } from "emdash";

export interface Company {
	email: string;
	phone: string;
	whatsapp: string;
	location: string;
	replyTime: string;
}

const defaults: Company = {
	email: "",
	phone: "",
	whatsapp: "",
	location: "United Arab Emirates",
	replyTime: "[time frame]",
};

/** Company details live in the `company` collection, entry slug `main`. */
export async function getCompany(): Promise<Company> {
	try {
		const { entry } = await getEmDashEntry("company", "main");
		const d = (entry?.data ?? {}) as Record<string, unknown>;
		const s = (k: string) => (typeof d[k] === "string" && (d[k] as string).trim() ? (d[k] as string) : "");
		return {
			email: s("email"),
			phone: s("phone"),
			whatsapp: s("whatsapp"),
			location: s("location") || defaults.location,
			replyTime: s("reply_time") || defaults.replyTime,
		};
	} catch {
		return defaults;
	}
}
