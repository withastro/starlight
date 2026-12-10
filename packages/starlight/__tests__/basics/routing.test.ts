import type { APIContext, GetStaticPathsResult } from 'astro';
import { getCollection } from 'astro:content';
import config from 'virtual:starlight/user-config';
import { expect, test, vi } from 'vitest';
import { routes, paths, getRouteBySlugParam } from '../../src/utils/routing';
import { slugToParam } from '../../src/utils/slugs';
import { getRoute } from '../../src/utils/routing/data';
import { useTranslations } from '../../src/utils/translations';
import type { Route } from '../../src/utils/routing/types';

vi.mock('astro:content', async () =>
	(await import('../test-utils')).mockedAstroContent({
		docs: [
			['404.md', { title: 'Not found' }],
			['index.mdx', { title: 'Home page' }],
			['guides/authoring-content.mdx', { title: 'Authoring content', draft: true }],
		],
	})
);

test('test suite is using correct env', () => {
	expect(config.title).toMatchObject({ en: 'Basics' });
});

test('route slugs are normalized', () => {
	const indexRoute = routes.find((route) => route.id === '');
	expect(indexRoute?.id).toBe('');
});

test('routes contain copy of original doc as entry', async () => {
	const docs = await getCollection('docs');
	for (const route of routes) {
		const doc = docs.find((doc) => doc.id === route.id || (doc.id === 'index' && route.id === ''));
		if (!doc) throw new Error('Expected to find doc for route ' + route.id);
		// Compare without ids as ids are normalized.
		const { id: __, ...loaderEntry } = route.entry;
		const { id: ___, ...loaderInput } = doc;
		expect(loaderEntry).toEqual(loaderInput);
	}
});

test('routes have locale data added', () => {
	for (const route of routes) {
		expect(route.lang).toBe('en');
		expect(route.dir).toBe('ltr');
		expect(route.locale).toBeUndefined();
	}
});

test('paths contain normalized slugs for path parameters', () => {
	const expectedPaths: GetStaticPathsResult = [
		{
			params: { slug: undefined },
		},
		{
			params: { slug: 'guides/authoring-content' },
		},
	];

	expect(paths).toEqual(expectedPaths);
});

test('the 404 route uses the custom page when there is a 404 entry', () => {
	const context = { params: {}, locals: { t: useTranslations('en') } } as APIContext;

	expect(getRoute(context).entry.data.title).toBe('Not found');
});

test('routes can be retrieved from their path parameters', () => {
	for (const route of routes) {
		const params = slugToParam(route.id);
		const routeFromParams = getRouteBySlugParam(params);

		expect(routeFromParams).toBe(route);
	}
});

test('routes includes drafts except in production', async () => {
	const routeMatcher = (route: Route) => route.id === 'guides/authoring-content';

	expect(routes.find(routeMatcher)).toBeTruthy();

	// Reset the modules registry so that re-importing `utils/routing.ts` re-evaluates the module and
	// re-computes the routes. Re-importing the module is necessary because top-level imports cannot
	// be re-evaluated.
	vi.resetModules();
	// Set the mode to production.
	vi.stubEnv('MODE', 'production');
	// Re-import the module to re-evaluate it.
	const { routes: prodRoutes } = await import('../../src/utils/routing');

	expect(prodRoutes.find(routeMatcher)).toBeFalsy();

	vi.unstubAllEnvs();
	vi.resetModules();
});
