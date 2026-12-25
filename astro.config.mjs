import cloudflare from "@astrojs/cloudflare";
import preact from "@astrojs/preact";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

// Pre-bundle every Preact entry up front. Without this, Vite discovers
// preact/devtools and preact/jsx-dev-runtime on the first request, re-optimizes
// mid-request and loads a second Preact copy in workerd. Hooks then crash with
// "Cannot read properties of undefined (reading '__H')" and the request dies
// with "Internal server error: terminated".
const preactDeps = [
	"preact",
	"preact/hooks",
	"preact/jsx-runtime",
	"preact/jsx-dev-runtime",
	"preact/debug",
	"preact/devtools",
	// Motion is imported by the home page sections, on the server and in the browser.
	"motion",
];

export default defineConfig({
	output: "server",
	adapter: cloudflare(),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		// The home page sections are Preact; the EmDash admin is React.
		preact({ include: ["**/components/suite/**"] }),
		react({ exclude: ["**/components/suite/**"] }),
		emdash({
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			storage: r2({ binding: "MEDIA" }),
		}),
	],
	devToolbar: { enabled: false },
	vite: {
		optimizeDeps: { include: preactDeps },
		environments: {
			ssr: { optimizeDeps: { include: preactDeps } },
		},
	},
});
