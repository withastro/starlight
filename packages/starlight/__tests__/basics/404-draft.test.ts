import type { APIContext } from 'astro';
import { expect, test, vi } from 'vitest';
import { getRoute } from '../../src/utils/routing/data';
import { useTranslations } from '../../src/utils/translations';

vi.mock('astro:content', async () =>
	(await import('../test-utils')).mockedAstroContent({
		docs: [['404.md', { title: 'Not found', draft: true }]],
	})
);

test('the 404 route does not use a draft 404 entry in production', async () => {
	const context = { params: {}, locals: { t: useTranslations('en') } } as APIContext;

	expect(getRoute(context).entry.data.title).toBe('Not found');

	// Reset the modules registry so that re-importing the module re-evaluates it and re-computes the
	// routes. Re-importing the module is necessary because top-level imports cannot
	// be re-evaluated.
	vi.resetModules();
	// Set the mode to production.
	vi.stubEnv('MODE', 'production');
	// Re-import the module to re-evaluate it.
	const { getRoute: getProdRoute } = await import('../../src/utils/routing/data');

	expect(getProdRoute(context).entry.data.title).toBe('404');

	vi.unstubAllEnvs();
	vi.resetModules();
});
