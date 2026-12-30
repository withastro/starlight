import { pathToFileURL } from 'node:url';
import { expect, test, vi } from 'vitest';
import { glob } from 'astro/loaders';
import { docsLoader } from '../../src/loaders';
import { getCollectionPathFromRoot } from '../../src/utils/collection';

vi.mock('astro/loaders', () => ({
	glob: vi.fn(() => ({ load: vi.fn() })),
}));

test.each(['my docs', '文档', 'docs#1', 'docs%20'])(
	"returns decoded collection paths for `srcDir` '%s'",
	(directory) => {
		const root = pathToFileURL('/project/');
		const srcDir = pathToFileURL(`/project/${directory}/`);

		for (const config of [
			{ root, srcDir },
			{ root: root.href, srcDir: srcDir.href },
		]) {
			expect(getCollectionPathFromRoot('docs', config)).toBe(directory + '/content/docs');
			expect(getCollectionPathFromRoot('i18n', config)).toBe(directory + '/content/i18n');
		}
	}
);

test('passes an encoded collection URL to the glob loader', async () => {
	const srcDir = new URL('file:///project/docs%231/');

	// @ts-expect-error - we only provide the config used by the loader in this test.
	await docsLoader().load({ config: { srcDir, integrations: [] } });

	expect(glob).toHaveBeenCalledWith(
		expect.objectContaining({ base: new URL('file:///project/docs%231/content/docs/') })
	);
});
