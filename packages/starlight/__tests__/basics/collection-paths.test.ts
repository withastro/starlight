import { expect, test, vi } from 'vitest';
import { glob, type LoaderContext } from 'astro/loaders';
import { docsLoader } from '../../src/loaders';
import { getCollectionPathFromRoot } from '../../src/utils/collection';

vi.mock('astro/loaders', () => ({
	glob: vi.fn(() => ({ load: vi.fn() })),
}));

test.each(['my docs', '文档', 'docs#1', 'docs%20'])(
	'resolves collection paths in %s',
	(directory) => {
		const root = new URL('file:///project/');
		const srcDir = new URL(encodeURIComponent(directory) + '/', root);
		for (const config of [
			{ root, srcDir },
			{ root: root.href, srcDir: srcDir.href },
		]) {
			expect(getCollectionPathFromRoot('docs', config)).toBe(directory + '/content/docs');
			expect(getCollectionPathFromRoot('i18n', config)).toBe(directory + '/content/i18n');
		}
	}
);

test('keeps reserved URL characters intact when loading docs', async () => {
	const root = new URL('file:///project/');
	const srcDir = new URL('docs%231/', root);
	await docsLoader().load({
		config: { root, srcDir, integrations: [] },
	} as unknown as LoaderContext);
	const options = vi.mocked(glob).mock.calls.at(-1)![0];
	expect(new URL(options.base!, root).href.replace(/\/$/, '')).toBe(
		'file:///project/docs%231/content/docs'
	);
});
