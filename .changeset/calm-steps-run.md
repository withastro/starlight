---
'@astrojs/starlight': patch
---

Fixes route middleware running twice when an earlier middleware calls `next()` without awaiting it
