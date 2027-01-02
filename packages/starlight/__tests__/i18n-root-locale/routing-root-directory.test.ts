import { expect, test, vi } from 'vitest';
import { routes } from '../../src/utils/routing';

vi.mock('astro:content', async () =>
	(await import('../test-utils')).mockedAstroContent({
		docs: [['root/overview.md', { title: 'Root access' }]],
	})
);

test('preserves a directory named `root` when localizing root pages', () => {
	expect(routes.map(({ id }) => id)).toEqual([
		'root/overview',
		'en/root/overview',
		'ar/root/overview',
	]);
	expect(routes[0]!.locale).toBeUndefined();
});
