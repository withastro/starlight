import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import { runPlugins } from '../../src/utils/plugins';
import { createTestPluginContext } from '../test-plugin-utils';

test('translates aside labels with only an Astro default locale', async () => {
	const context = createTestPluginContext();
	context.config.i18n = {
		defaultLocale: 'id',
		locales: ['id'],
		routing: {
			prefixDefaultLocale: false,
			redirectToDefaultLocale: true,
			fallbackType: 'redirect',
		},
	};
	const { useTranslations, absolutePathToLang } = await runPlugins(
		{ title: 'Test Docs' },
		undefined,
		context
	);
	const file = fileURLToPath(new URL('content/docs/index.mdx', context.config.srcDir));
	expect(useTranslations(absolutePathToLang(file))('aside.note')).toBe('Catatan');
});

test('uses Astro locales in plugins and after unrelated config updates', async () => {
	const context = createTestPluginContext();
	context.config.i18n = {
		defaultLocale: 'en',
		locales: ['en', { path: 'bahasa', codes: ['id'] }],
		routing: {
			prefixDefaultLocale: false,
			redirectToDefaultLocale: true,
			fallbackType: 'redirect',
		},
	};
	const file = fileURLToPath(new URL('content/docs/bahasa/test.md', context.config.srcDir));
	const result = await runPlugins(
		{ title: 'Test Docs' },
		[
			{
				name: 'test-plugin',
				hooks: {
					'config:setup'({ config, updateConfig, useTranslations, absolutePathToLang }) {
						expect(config.locales).toBeUndefined();
						expect(absolutePathToLang(file)).toBe('id');
						expect(useTranslations('id')('aside.note')).toBe('Catatan');
						updateConfig({ description: 'Updated' });
					},
				},
			},
		],
		context
	);
	expect(result.absolutePathToLang(file)).toBe('id');
	expect(result.useTranslations('id')('aside.note')).toBe('Catatan');
});

test('a locale update takes effect in the same hook and subsequent hooks', async () => {
	const context = createTestPluginContext();
	const file = fileURLToPath(new URL('content/docs/index.md', context.config.srcDir));
	const result = await runPlugins(
		{ title: 'Test Docs' },
		[
			{
				name: 'update-locale',
				hooks: {
					'i18n:setup'({ injectTranslations }) {
						injectTranslations({ id: { 'aside.tip': 'Custom tip' } });
					},
					'config:setup'({ updateConfig, useTranslations, absolutePathToLang }) {
						expect(useTranslations(undefined)('aside.note')).toBe('Note');
						updateConfig({ locales: { root: { label: 'Indonesia', lang: 'id' } } });
						expect(absolutePathToLang(file)).toBe('id');
						expect(useTranslations(undefined)('aside.note')).toBe('Catatan');
					},
				},
			},
			{
				name: 'check-translations',
				hooks: {
					'config:setup'({ useTranslations }) {
						expect(useTranslations('id')('aside.tip')).toBe('Custom tip');
					},
				},
			},
		],
		context
	);
	expect(result.useTranslations(undefined)('aside.note')).toBe('Catatan');
});
