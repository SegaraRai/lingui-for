# unplugin-markup-import

## 0.2.4

### Patch Changes

- Fix the `vite` peer dependency range. The published packages required the alias `npm:@voidzero-dev/vite-plus-core@1.6.0`; they now accept `vite` `>=3` again.

## 0.2.3

### Patch Changes

- Publish through npm staged publishing from GitHub Actions. A maintainer approves each version with 2FA before npm serves it. This release contains no code changes.

## 0.2.2

### Patch Changes

- [#59](https://github.com/SegaraRai/lingui-for/pull/59) [`b356b5f`](https://github.com/SegaraRai/lingui-for/commit/b356b5fba2755ae0351f1dfc75b80ba5089ec62f) Thanks [@SegaraRai](https://github.com/SegaraRai)! - Update parser, analyzer, and markup transformation dependencies.

## 0.2.1

### Patch Changes

- [#44](https://github.com/SegaraRai/lingui-for/pull/44) [`e91972b`](https://github.com/SegaraRai/lingui-for/commit/e91972bfea99f72094be9190c787578239293319) Thanks [@SegaraRai](https://github.com/SegaraRai)! - Update workspace dependencies and compatibility coverage.

## 0.2.0

### Minor Changes

- [`838bbd5`](https://github.com/SegaraRai/lingui-for/commit/838bbd5dfe812cb8a371a73db4e8edd4fb4e1bcd) Thanks [@SegaraRai](https://github.com/SegaraRai)! - **BREAKING CHANGE** Drop support for bun, esbuild, rspack and webpack.

- [`5c4bcae`](https://github.com/SegaraRai/lingui-for/commit/5c4bcaea3eef2b579cde9137b0d37f221898cc91) Thanks [@SegaraRai](https://github.com/SegaraRai)! - **BREAKING CHANGE** Route all non-self markup imports through generated facade modules by default, add an `externalize` option to opt specific imports out, and skip applying the plugin during dev server runs.

### Patch Changes

- [`838bbd5`](https://github.com/SegaraRai/lingui-for/commit/838bbd5dfe812cb8a371a73db4e8edd4fb4e1bcd) Thanks [@SegaraRai](https://github.com/SegaraRai)! - Added `include` and `exclude` options.

  To fix type definition file generation, the plugin now generates temporary files during the build.
  This requires knowing the target markup files ahead of time, which makes the previous automatic
  detection based on the module graph no longer feasible. Users must now explicitly specify the
  location of their markup files using these new options.

## 0.1.1

### Patch Changes

- 86454f6: Migrate to Trusted Publishing.

## 0.1.0

### Minor Changes

- 997bc6f: Initial Release.
