/** Visual treatment for blog cards, chosen per post in the admin ("tone" field). */
export function tileFor(tone?: string | null) {
	switch (tone) {
		case "navy":
			return { bg: "linear-gradient(160deg, #18244F, #0B0E17)", color: "#BBB5FA" };
		case "green":
			return { bg: "radial-gradient(circle at 50% 60%, rgba(173,241,91,.22), #0B0E17 70%)", color: "#ADF15B" };
		default:
			return { bg: "#0B0E17", color: "#ADF15B" };
	}
}
