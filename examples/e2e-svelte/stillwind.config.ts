import { defineConfig, lintPresets } from "stillwind/config";

export default defineConfig({
  projects: [
    {
      css: "./src/stillwind.css",
      files: ["src/**/*.{ts,svelte}"],
      lint: {
        extends: [lintPresets.recommended],
        rules: {
          "conflicting-utilities": {
            // daisyUI expects these base classes with modifiers such as `btn-outline`
            ignoredUtilities: ["btn", "join"],
          },
        },
      },
    },
  ],
});
