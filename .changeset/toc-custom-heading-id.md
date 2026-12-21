---
'@astrojs/starlight': patch
---

Fixes table of contents highlighting for headings with IDs containing characters like `:` or `/`, for example custom IDs passed to the `<StarlightPage>` component’s `headings` prop.
