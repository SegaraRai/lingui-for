---
"unplugin-lingui-macro": patch
"unplugin-markup-import": patch
"lingui-for-astro": patch
"lingui-for-svelte": patch
---

Fix the `vite` peer dependency range. The published packages required the alias `npm:@voidzero-dev/vite-plus-core@1.6.0`; they now accept `vite` `>=3` again.
