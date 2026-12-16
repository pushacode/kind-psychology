// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

const indexable = process.env.PUBLIC_INDEXABLE === "true";

// https://astro.build/config
export default defineConfig({
	site: "https://kindpsychology.ca",
	output: "static",
	integrations: [
		sitemap({
			filter: (page) => {
				if (!indexable) return false;
				return !page.includes("/contact/thank-you");
			},
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});