import { afterEach, describe, expect, test, vi } from 'vitest';
import type { createPathFormatter } from '../../src/utils/createPathFormatter';

vi.mock('astro:content', async () =>
	(await import('../test-utils')).mockedAstroContent({
		docs: [
			['index.mdx', { title: 'Home Page' }],
			['guides/node.js.md', { title: 'Node.js' }],
			['guides/café.js.md', { title: 'Café.js' }],
			['guides/c#.net.md', { title: 'C#' }],
		],
	})
);

type FormatPathOptions = Parameters<typeof createPathFormatter>[0];

/** Get the `href` of a manual sidebar link in a project using the passed config options. */
async function getSidebarHref(
	link: string,
	opts: FormatPathOptions,
	{ base = '/', locale }: { base?: string; locale?: string } = {}
) {
	vi.resetModules();
	vi.stubEnv('BASE_URL', base);
	vi.doMock('../../src/utils/format-path', async () => {
		const { createPathFormatter } = await import('../../src/utils/createPathFormatter');
		return { formatPath: createPathFormatter(opts) };
	});
	const { getSidebarFromConfig } = await import('../../src/utils/navigation');
	const [entry] = getSidebarFromConfig(
		[{ label: 'Test', link, translations: {}, attrs: {} }],
		'/',
		locale
	);
	return entry?.type === 'link' ? entry.href : undefined;
}

afterEach(() => {
	vi.doUnmock('../../src/utils/format-path');
	vi.unstubAllEnvs();
});

describe.each<FormatPathOptions>([
	{ format: 'directory', trailingSlash: 'always' },
	{ format: 'directory', trailingSlash: 'never' },
	{ format: 'directory', trailingSlash: 'ignore' },
	{ format: 'preserve', trailingSlash: 'always' },
	{ format: 'preserve', trailingSlash: 'never' },
	{ format: 'preserve', trailingSlash: 'ignore' },
	{ format: 'file', trailingSlash: 'ignore' },
])('links to files with %o', (opts) => {
	test.each([
		'/llms.txt',
		'/downloads/MANUAL.PDF',
		'/manual.pdf#page=2',
		'/data.json?v=1.0',
		'/100%.pdf',
	])('does not change %s', async (link) => {
		expect(await getSidebarHref(link, opts)).toBe(link);
	});

	test('adds the base', async () => {
		expect(await getSidebarHref('/llms.txt', opts, { base: '/base/' })).toBe('/base/llms.txt');
	});

	test('adds the locale', async () => {
		expect(await getSidebarHref('/llms.txt', opts, { locale: 'fr' })).toBe('/fr/llms.txt');
	});
});

describe('links to pages containing a period', () => {
	test.each([
		// Existing page
		{ link: '/guides/node.js', directory: '/guides/node.js/', file: '/guides/node.js.html' },
		// Existing page with a hash
		{
			link: '/guides/node.js#setup',
			directory: '/guides/node.js/#setup',
			file: '/guides/node.js.html#setup',
		},
		// Existing page with percent-encoded characters
		{
			link: '/guides/caf%C3%A9.js',
			directory: '/guides/caf%C3%A9.js/',
			file: '/guides/caf%C3%A9.js.html',
		},
		{
			link: '/guides/cafe%CC%81.js',
			directory: '/guides/cafe%CC%81.js/',
			file: '/guides/cafe%CC%81.js.html',
		},
		{ link: '/guides/c%23.net', directory: '/guides/c%23.net/', file: '/guides/c%23.net.html' },
		// Version number
		{ link: '/releases/v1.2', directory: '/releases/v1.2/', file: '/releases/v1.2.html' },
		// Trailing slash
		{ link: '/api/foo.bar/', directory: '/api/foo.bar/', file: '/api/foo.bar.html' },
		// Period in a parent directory
		{ link: '/node.js/intro', directory: '/node.js/intro/', file: '/node.js/intro.html' },
		// HTML extension
		{ link: '/guides/faq.html', directory: '/guides/faq/', file: '/guides/faq.html' },
	])('formats $link as a page', async ({ link, directory, file }) => {
		expect(await getSidebarHref(link, { format: 'directory', trailingSlash: 'always' })).toBe(
			directory
		);
		expect(await getSidebarHref(link, { format: 'file' })).toBe(file);
	});
});
