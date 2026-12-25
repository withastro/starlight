import type { AstroConfig } from 'astro';
import { AstroError } from 'astro/errors';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import type { i18nSchemaOutput } from '../schemas/i18n';
import { createTranslationSystem } from './createTranslationSystem';
import type { StarlightConfig } from './user-config';

type LocaleConfig = Pick<StarlightConfig, 'defaultLocale' | 'locales'>;

const contentCollectionFileExtensions = ['.json', '.yaml', '.yml'];

/**
 * Loads and creates a translation system from the file system.
 * Only for use in integration code.
 * In modules loaded by Vite/Astro, import [`useTranslations`](./translations.ts) instead.
 *
 * @see [`./translations.ts`](./translations.ts)
 */
export async function createTranslationSystemFromFs<T extends i18nSchemaOutput>(
	opts: LocaleConfig | (() => LocaleConfig),
	{ srcDir }: Pick<AstroConfig, 'srcDir'>,
	pluginTranslations: Record<string, T> = {}
) {
	/** All translation data from the i18n collection, keyed by `id`, which matches locale. */
	const userTranslations: Record<string, i18nSchemaOutput> = {};
	try {
		const i18nDir = new URL('content/i18n/', srcDir);
		// Load the user’s i18n directory
		const files = await fs.readdir(i18nDir, 'utf-8');
		// Load the user’s i18n collection and ignore the error if it doesn’t exist.
		for (const file of files) {
			const filePath = path.parse(file);
			if (!contentCollectionFileExtensions.includes(filePath.ext)) continue;
			const id = filePath.name;
			const url = new URL(file, i18nDir);
			const content = await fs.readFile(url, 'utf-8');
			try {
				userTranslations[id] = (
					filePath.ext === '.json' ? JSON.parse(content) : parse(content)
				) as i18nSchemaOutput;
			} catch (e) {
				const message = e instanceof Error ? e.message : String(e);
				const error = new AstroError(`Failed to parse '${fileURLToPath(url)}'`, message);
				error.cause = e;
				throw error;
			}
		}
	} catch (e: unknown) {
		if (e instanceof Error && 'code' in e && e.code === 'ENOENT') {
			// i18nDir doesn’t exist, so we ignore the error.
		} else {
			// Other errors may be meaningful, e.g. JSON syntax errors, so should be thrown.
			throw e;
		}
	}

	const getConfig = typeof opts === 'function' ? opts : () => opts;
	let config = getConfig();
	let translate = createTranslationSystem(config, userTranslations, pluginTranslations);
	return (lang: string | undefined) => {
		const current = getConfig();
		if (current !== config) {
			translate = createTranslationSystem(current, userTranslations, pluginTranslations);
			config = current;
		}
		return translate(lang);
	};
}
