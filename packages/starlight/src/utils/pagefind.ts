import type { Instance } from '@pagefind/component-ui';

/**
 * Module sharing the Pagefind Component UI instance created by the `<Search>`
 * component with the public `getPagefindInstance()` API exported from
 * `@astrojs/starlight/pagefind`.
 *
 * The setter called by the `<Search>` component lives in this internal module
 * so that it's never exposed as part of the public API.
 */
let resolvePagefindInstance: (instance: Instance) => void;

export const pagefindInstance = new Promise<Instance>((resolve) => {
	resolvePagefindInstance = resolve;
});

export function setPagefindInstance(instance: Instance) {
	resolvePagefindInstance(instance);
}
