// Seed content uses "[Like this]" for values the client still has to supply.
// Treat those as empty so pages hide them instead of printing the placeholder.
export function filled(v: unknown): string {
	if (typeof v !== "string") return "";
	const t = v.trim();
	return t && !/^\[.*\]$/s.test(t) ? t : "";
}
