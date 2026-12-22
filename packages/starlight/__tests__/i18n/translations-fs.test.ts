import { describe, expect, test } from 'vitest';
import translations from '../../src/translations';
import { createTranslationSystemFromFs } from '../../src/utils/translations-fs';

describe('createTranslationSystemFromFs', () => {
	test('creates a translation system that returns default strings', async () => {
		const useTranslations = await createTranslationSystemFromFs(
			{
				locales: { en: { label: 'English', dir: 'ltr' } },
				defaultLocale: { label: 'English', locale: 'en', dir: 'ltr' },
			},
			// Using non-existent `_src/` to ignore custom files in this test fixture.
			{ srcDir: new URL('./_src/', import.meta.url) }
		);
		const t = useTranslations('en');
		expect(t('page.editLink')).toMatchInlineSnapshot('"Edit page"');
	});

	test('creates a translation system that uses custom strings', async () => {
		const useTranslations = await createTranslationSystemFromFs(
			{
				locales: {
					en: { label: 'English', dir: 'ltr', lang: 'en' },
					fr: { label: 'Français', dir: 'ltr', lang: 'fr' },
				},
				defaultLocale: { label: 'English', locale: 'en', dir: 'ltr' },
			},
			// Using `src/` to load custom files in this test fixture.
			{ srcDir: new URL('./src/', import.meta.url) }
		);
		// From an i18n JSON file
		let t = useTranslations('en');
		expect(t('page.editLink')).toMatchInlineSnapshot('"Make this page different"');
		// From an i18n YAML file
		t = useTranslations('fr');
		expect(t('page.editLink')).toMatchInlineSnapshot('"Rendre cette page différente"');
	});

	test('supports root locale', async () => {
		const useTranslations = await createTranslationSystemFromFs(
			{
				locales: { root: { label: 'English', dir: 'ltr', lang: 'en' } },
				defaultLocale: { label: 'English', locale: 'root', lang: 'en', dir: 'ltr' },
			},
			// Using `src/` to load custom files in this test fixture.
			{ srcDir: new URL('./src/', import.meta.url) }
		);
		const t = useTranslations(undefined);
		expect(t('page.editLink')).toMatchInlineSnapshot('"Make this page different"');
	});

	test('returns translation for unknown language', async () => {
		const useTranslations = await createTranslationSystemFromFs(
			{
				locales: { root: { label: 'English', dir: 'ltr', lang: 'en' } },
				defaultLocale: { label: 'English', locale: undefined, dir: 'ltr' },
			},
			// Using `src/` to load custom files in this test fixture.
			{ srcDir: new URL('./src/', import.meta.url) }
		);
		const t = useTranslations('fr');
		expect(t('page.editLink')).toMatchInlineSnapshot('"Make this page different"');
	});

	test('handles empty i18n directory', async () => {
		const useTranslations = await createTranslationSystemFromFs(
			{ locales: {}, defaultLocale: { label: 'English', locale: 'en', dir: 'ltr' } },
			// Using `empty-src/` to emulate empty `src/content/i18n/` directory.
			{ srcDir: new URL('./empty-src/', import.meta.url) }
		);
		const t = useTranslations('en');
		expect(t('page.editLink')).toMatchInlineSnapshot('"Edit page"');
	});

	test('throws on malformed i18n JSON', async () => {
		await expect(() =>
			createTranslationSystemFromFs(
				{ locales: {}, defaultLocale: { label: 'English', locale: 'en', dir: 'ltr' } },
				// Using `malformed-json-src/` to trigger syntax error in bad JSON file.
				{ srcDir: new URL('./malformed-json-src/', import.meta.url) }
			)
		).rejects.toThrow(/Failed to parse '.+src[\\/]content[\\/]i18n[\\/]en\.json'/);
	});

	test('throws on malformed i18n YAML', async () => {
		await expect(() =>
			createTranslationSystemFromFs(
				{ locales: {}, defaultLocale: { label: 'English', locale: 'en', dir: 'ltr' } },
				// Using `malformed-yaml-src/` to trigger syntax error in bad YAML file.
				{ srcDir: new URL('./malformed-yaml-src/', import.meta.url) }
			)
		).rejects.toThrow(/Failed to parse '.+src[\\/]content[\\/]i18n[\\/]en\.yml'/);
	});

	test('creates a translation system that uses custom strings injected by plugins', async () => {
		const useTranslations = await createTranslationSystemFromFs(
			{
				locales: { en: { label: 'English', dir: 'ltr' } },
				defaultLocale: { label: 'English', locale: 'en', dir: 'ltr' },
			},
			// Using non-existent `_src/` to ignore custom files in this test fixture.
			{ srcDir: new URL('./_src/', import.meta.url) },
			{ en: { 'page.editLink': 'Make this page even more different' } }
		);
		const t = useTranslations('en');
		expect(t('page.editLink')).toMatchInlineSnapshot('"Make this page even more different"');
	});

	test('creates a translation system that prioritizes user translations over plugin translations', async () => {
		const useTranslations = await createTranslationSystemFromFs(
			{
				locales: { en: { label: 'English', dir: 'ltr' } },
				defaultLocale: { label: 'English', locale: 'en', dir: 'ltr' },
			},
			// Using `src/` to load custom files in this test fixture.
			{ srcDir: new URL('./src/', import.meta.url) },
			{ en: { 'page.editLink': 'Make this page even more different' } }
		);
		const t = useTranslations('en');
		expect(t('page.editLink')).toMatchInlineSnapshot('"Make this page different"');
	});

	describe('matches built-in translations', () => {
		// Using non-existent `_src/` to ignore custom files in these tests.
		const srcDir = new URL('./_src/', import.meta.url);

		test('uses built-in strings of the base language for a default locale with a numeric region', async () => {
			const useTranslations = await createTranslationSystemFromFs(
				{
					locales: undefined,
					defaultLocale: { label: 'Español', locale: undefined, lang: 'es-419', dir: 'ltr' },
				},
				{ srcDir }
			);
			const t = useTranslations('es-419');
			expect(t('page.editLink')).toBe(translations.es?.['page.editLink']);
		});

		test.each([
			// Exact match
			{ lang: 'zh-TW', builtin: 'zh-TW' },
			// Numeric region
			{ lang: 'es-419', builtin: 'es' },
			// Variant after the region
			{ lang: 'ca-ES-valencia', builtin: 'ca' },
			// Simplified Chinese implied by the region
			{ lang: 'zh-CN', builtin: 'zh' },
			// Simplified Chinese with an explicit script
			{ lang: 'zh-Hans', builtin: 'zh' },
			// Traditional Chinese implied by the region
			{ lang: 'zh-HK', builtin: 'zh-TW' },
			// Traditional Chinese with an explicit script
			{ lang: 'zh-Hant', builtin: 'zh-TW' },
		])('uses built-in `$builtin` strings for locale `$lang`', async ({ lang, builtin }) => {
			const useTranslations = await createTranslationSystemFromFs(
				{
					// No locale uses the base language of `lang` (e.g. `es` for `es-419`) as i18next would
					// fallback to it and the test would pass even if matching failed.
					locales: {
						root: { label: 'English', lang: 'en', dir: 'ltr' },
						other: { label: lang, lang, dir: 'ltr' },
					},
					defaultLocale: { label: 'English', lang: 'en', dir: 'ltr', locale: 'root' },
				},
				{ srcDir }
			);
			const t = useTranslations(lang);
			expect(t('page.editLink')).toBe(translations[builtin]?.['page.editLink']);
		});
	});
});
