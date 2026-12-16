/// <reference types="astro/client" />

interface ImportMetaEnv {
	readonly PUBLIC_TURNSTILE_SITE_KEY: string;
	/** Set to "true" on production (main) at launch. Omit or "false" on staging preview builds. */
	readonly PUBLIC_INDEXABLE: string;
	/** Canonical origin; default https://kindpsychology.ca */
	readonly PUBLIC_SITE_ORIGIN: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}