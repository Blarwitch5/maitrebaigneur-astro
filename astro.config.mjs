import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import icon from "astro-icon";
import { alternatePaths } from "./src/i18n/routes.ts";

const SITE = "https://www.maitrebaigneur.com";

// https://astro.build/config
export default defineConfig({
	site: SITE,
	// Français à la racine, anglais sous /en (voir src/i18n/routes.ts pour les slugs traduits).
	i18n: {
		locales: ["fr", "en"],
		defaultLocale: "fr",
		routing: { prefixDefaultLocale: false },
	},
	adapter: vercel(),
	vite: {
		customLogger: {
			info(msg) {
				console.info(msg);
			},
			warn(msg, ...args) {
				// Supprime l'avertissement de dépréciation Vite "glob option as" (provenant d'Astro/deps)
				const text = typeof msg === "string" ? msg : String(msg ?? "");
				if (text.includes("glob option") && text.includes("as") && text.includes("deprecated")) {
					return;
				}
				console.warn(msg, ...args);
			},
			warnOnce(msg, ...args) {
				const text = typeof msg === "string" ? msg : String(msg ?? "");
				if (text.includes("glob option") && text.includes("as") && text.includes("deprecated")) {
					return;
				}
				console.warn(msg, ...args);
			},
			error(msg) {
				console.error(msg);
			},
			clearScreen() {},
			hasWarned: false,
		},
		optimizeDeps: {
			exclude: ['react/jsx-dev-runtime'],
		},
	},
	//changed because conflict in local with Local by Flywheel for port 3000
	server: {
		port: 3000,
	},
	// Images responsives : chaque <Image>/<Picture> reçoit un srcset (1x à 2x la largeur demandée)
	// et un sizes par défaut. Les styles injectés par Astro sont désactivés, la mise en page reste en SCSS.
	image: {
		layout: "constrained",
		responsiveStyles: false,
	},
	integrations: [
		icon({ iconDir: "src/assets/images/icons" }),
		react(),
		sitemap({
			changefreq: "weekly",
			// Les slugs diffèrent selon la langue : les alternates viennent de la table des routes,
			// pas de l'option i18n du plugin (qui suppose des chemins identiques).
			serialize(item) {
				const alt = alternatePaths(new URL(item.url).pathname);
				if (alt) {
					const fr = `${SITE}${alt.fr === "/" ? "/" : `${alt.fr}/`}`;
					const en = `${SITE}${alt.en}/`;
					item.links = [
						{ lang: "fr-FR", url: fr },
						{ lang: "en-GB", url: en },
						{ lang: "x-default", url: fr },
					];
				}
				return item;
			},
		}),
	],
});
