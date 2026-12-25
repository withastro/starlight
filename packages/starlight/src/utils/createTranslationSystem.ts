import i18next, { type ExistsFunction, type TFunction } from 'i18next';
import type { i18nSchemaOutput } from '../schemas/i18n';
import builtinTranslations from '../translations/index';
import { BuiltInDefaultLocale } from './i18n';
import type { StarlightConfig } from './user-config';
import type { UserI18nKeys, UserI18nSchema } from './translations';

/**
 * The namespace for i18next resources used by Starlight.
 * All translations handled by Starlight are stored in the same namespace and Starlight always use
 * a new instance of i18next configured for this namespace.
 */
const i18nextNamespace = 'starlight' as const;
export type I18nextNamespace = typeof i18nextNamespace;

export function createTranslationSystem<T extends i18nSchemaOutput>(
	config: Pick<StarlightConfig, 'defaultLocale' | 'locales'>,
	userTranslations: Record<string, T>,
	pluginTranslations: Record<string, T> = {}
) {
	const defaultLocale =
		config.defaultLocale.lang || config.defaultLocale?.locale || BuiltInDefaultLocale.lang;

	const translations = {
		[defaultLocale]: buildResources(
			getBuiltinTranslations(defaultLocale),
			pluginTranslations[defaultLocale],
			userTranslations[defaultLocale]
		),
	};

	if (config.locales) {
		for (const locale in config.locales) {
			const lang = localeToLang(locale, config.locales, config.defaultLocale);

			translations[lang] = buildResources(
				getBuiltinTranslations(lang),
				pluginTranslations[lang],
				userTranslations[lang]
			);
		}
	}

	const i18n = i18next.createInstance();
	// All resources are in memory. Plugins can request translations synchronously after updateConfig().
	void i18n.init({
		initAsync: false,
		resources: translations,
		fallbackLng:
			config.defaultLocale.lang || config.defaultLocale?.locale || BuiltInDefaultLocale.lang,
	});

	/**
	 * Generate a utility function that returns UI strings for the given language.
	 *
	 * Also includes a few utility methods:
	 * - `all()` method for getting the entire dictionary.
	 * - `exists()` method for checking if a key exists in the dictionary.
	 * - `dir()` method for getting the text direction of the locale.
	 *
	 * @param {string | undefined} [lang]
	 * @example
	 * const t = useTranslations('en');
	 * const label = t('search.label');
	 * // => 'Search'
	 * const dictionary = t.all();
	 * // => { 'skipLink.label': 'Skip to content', 'search.label': 'Search', ... }
	 * const exists = t.exists('search.label');
	 * // => true
	 * const dir = t.dir();
	 * // => 'ltr'
	 */
	return (lang: string | undefined) => {
		lang ??= config.defaultLocale?.lang || BuiltInDefaultLocale.lang;

		const t = i18n.getFixedT(lang, i18nextNamespace) as I18nT;
		t.all = () => i18n.getResourceBundle(lang, i18nextNamespace) as ReturnType<I18nT['all']>;
		t.exists = (key, options) => i18n.exists(key, { lng: lang, ns: i18nextNamespace, ...options });
		t.dir = (dirLang = lang) => i18n.dir(dirLang);

		return t;
	};
}

/**
 * Get Starlight built-in UI strings for a specific BCP-47 language tag.
 * It uses the built-in translation for the exact tag if there is one, otherwise the one with the
 * same language and script if any, otherwise returns `undefined`.
 */
function getBuiltinTranslations(lang: string) {
	// Exact match, e.g. `fr`, `pt` or `zh-TW`.
	if (builtinTranslations[lang]) return builtinTranslations[lang];

	try {
		// Figure out the script when the tag doesn't include it, e.g. `zh-HK` → `zh-Hant-HK`.
		const { language, script } = new Intl.Locale(lang).maximize();

		// Find a built-in translation that matches the maximized language and script.
		// When a language uses only one script, the scripts always match and so the base language is
		// used, e.g. `es-419` → `es`.
		// For languages with multiple scripts, e.g. Chinese, the script determines which built-in
		// translation to use, e.g. `zh-Hant` and `zh-HK` → `zh-TW` (Traditional) and not `zh`
		// (Simplified).
		const match = Object.keys(builtinTranslations).find((key) => {
			const builtin = new Intl.Locale(key).maximize();
			return builtin.language === language && builtin.script === script;
		});

		return match ? builtinTranslations[match] : undefined;
	} catch {
		// `new Intl.Locale()` throws an error for invalid tags.
		return undefined;
	}
}

/**
 * Get the BCP-47 language tag for the given locale.
 * @param locale Locale string or `undefined` for the root locale.
 */
function localeToLang(
	locale: string | undefined,
	locales: StarlightConfig['locales'],
	defaultLocale: StarlightConfig['defaultLocale']
): string {
	const lang = locale ? locales?.[locale]?.lang : locales?.root?.lang;
	const defaultLang = defaultLocale?.lang || defaultLocale?.locale;
	return lang || defaultLang || BuiltInDefaultLocale.lang;
}

type BuiltInStrings = (typeof builtinTranslations)['en'];

/** Build an i18next resources dictionary by layering preferred translation sources. */
function buildResources<T extends i18nSchemaOutput>(
	...dictionaries: (T | BuiltInStrings | undefined)[]
): { [i18nextNamespace]: BuiltInStrings & T } {
	const dictionary: Partial<BuiltInStrings> = {};
	// Iterate over alternate dictionaries to avoid overwriting preceding values with `undefined`.
	for (const dict of dictionaries) {
		for (const key in dict) {
			const value = dict[key as keyof typeof dict];
			if (value) dictionary[key as keyof typeof dictionary] = value;
		}
	}
	return { [i18nextNamespace]: dictionary as BuiltInStrings & T };
}

// `keyof BuiltInStrings` and `UserI18nKeys` may contain some identical keys, e.g. the built-in UI
// strings. We let TypeScript merge them into a single union type so that plugins with a TypeScript
// configuration preventing `UserI18nKeys` to be properly inferred can still get auto-completion
// for built-in UI strings.
export type I18nKeys = keyof BuiltInStrings | UserI18nKeys | keyof StarlightApp.I18n;

export type I18nT = TFunction<'starlight', undefined> & {
	all: () => UserI18nSchema;
	exists: ExistsFunction;
	dir: (lang?: string) => 'ltr' | 'rtl';
};
