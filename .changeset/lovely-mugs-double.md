---
"@astrojs/starlight": minor
---

Adds an optional `value` prop to `<TabItem>` so you can sync tabs with different labels.

For example, `<TabItem label="Install with npm" value="npm">` syncs with `<TabItem label="npm">` when both `<Tabs>` components use the same `syncKey`.
