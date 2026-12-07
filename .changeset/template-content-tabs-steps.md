---
'@astrojs/starlight': patch
---

Fixes an issue where the content of `<template>` elements, e.g. a declarative shadow DOM, was stripped from `<Tabs>` and `<Steps>` components.
