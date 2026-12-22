---
'@astrojs/starlight': patch
---

Fixes built-in UI translations not being used for locales with a language tag including a numeric region or a script, such as `es-419` or `zh-Hant`.
