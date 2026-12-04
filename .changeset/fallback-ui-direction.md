---
'@astrojs/starlight': patch
---

Fixes the direction and language of UI strings on pages showing fallback content. The “untranslated content” notice, edit link, and last updated date now use the current locale instead of the fallback content’s language, so they no longer render left-to-right in right-to-left locales.
