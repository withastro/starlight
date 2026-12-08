---
"@astrojs/starlight": minor
---

Updates Starlight search UI to use Pagefind's new [Component UI](https://pagefind.app/docs/search-ui/).

⚠️ **Potentially breaking change:** The markup, class names, and CSS custom properties used by Starlight's search have changed. If you use a plugin, theme, custom styles, or a [`Search` component override](https://starlight.astro.build/reference/overrides/#search) targeting the previous Pagefind UI, you may need to update them for the new UI.

The Pagefind Component UI uses `.pf-*` class names and can be customized using [`--pf-*` CSS custom properties](https://pagefind.app/docs/css-variables/). See [`Search.astro`](https://github.com/withastro/starlight/blob/main/packages/starlight/src/components/Search.astro) on GitHub for the full source code of the updated component.
