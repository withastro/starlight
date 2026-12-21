import type { APIContext } from 'astro';
import { expect, test, vi } from 'vitest';
import type { StarlightRouteData } from '../../src/route-data';
import { attachRouteDataAndRunMiddleware } from '../../src/utils/routing/middleware';

const calls = vi.hoisted((): string[] => []);

vi.mock('virtual:starlight/route-middleware', () => ({
	routeMiddleware: [
		(_context: APIContext, next: () => Promise<void>) => {
			calls.push('first');
			// Not awaited: middleware may call `next()` without waiting for it.
			void next();
		},
		async () => {
			calls.push('second');
			await Promise.resolve();
		},
		() => {
			calls.push('third');
		},
	],
}));

test('runs each middleware once when `next()` is not awaited', async () => {
	await attachRouteDataAndRunMiddleware({ locals: {} } as APIContext, {} as StarlightRouteData);
	expect(calls).toEqual(['first', 'second', 'third']);
});
