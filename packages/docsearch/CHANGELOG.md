# @astrojs/starlight-docsearch

## 0.9.0

### Minor Changes

- [#3346](https://github.com/withastro/starlight/pull/3346) [`63e6500`](https://github.com/withastro/starlight/commit/63e6500bba62d0bff12ae83ae020743a0703093f) Thanks [@dylantientcheu](https://github.com/dylantientcheu)! - Adds support for DocSearch v5, drops support for DocSearch v3.

  #### Update your DocSearch configuration

  ⚠️ **BREAKING CHANGE:** Removes the `indexName` and `searchParameters` options. Use the new `indices` option to set the Algolia indices to search. Each entry can be either an index name or an object with a `name` and optional `searchParameters` for that index:

  ```diff
  starlightDocSearch({
    appId: 'YOUR_APP_ID',
    apiKey: 'YOUR_SEARCH_API_KEY',
  - indexName: 'YOUR_INDEX_NAME',
  - searchParameters: { facetFilters: ['version:v5'] },
  + indices: [{ name: 'YOUR_INDEX_NAME', searchParameters: { facetFilters: ['version:v5'] } }],
  })
  ```

  If you use the [`clientOptionsModule` option](https://starlight.astro.build/guides/site-search/#additional-docsearch-options), update your configuration file by following the [DocSearch v4](https://docsearch.algolia.com/docs/v4/migrating-from-v3/) and [DocSearch v5](https://docsearch.algolia.com/docs/migrating-from-v4/) migration guides.

  #### Update your translations

  ⚠️ **BREAKING CHANGE:** If you translate the DocSearch UI, rename the following keys in your translation files:

  - `docsearch.searchBox.resetButtonTitle` → `docsearch.searchBox.clearButtonTitle`
  - `docsearch.searchBox.resetButtonAriaLabel` → `docsearch.searchBox.clearButtonAriaLabel`
  - `docsearch.searchBox.cancelButtonText` → `docsearch.searchBox.closeButtonText`
  - `docsearch.searchBox.cancelButtonAriaLabel` → `docsearch.searchBox.closeButtonAriaLabel`
  - `docsearch.footer.searchByText` → `docsearch.footer.poweredByText`

  DocSearch v5 also updates the wording of some default UI strings so you may want to review your existing translations.

  See ["Translating the DocSearch UI"](https://starlight.astro.build/guides/site-search/#translating-the-docsearch-ui) in the Starlight documentation for all available keys and their default values.

  #### Review your custom DocSearch styles

  ⚠️ **BREAKING CHANGE:** The DocSearch v5 search modal uses updated markup and [CSS custom properties](https://docsearch.algolia.com/docs/packages/css/styling/#override-variables). If you customize the appearance of DocSearch with your own CSS, check that your styles still apply as expected.

- [#3346](https://github.com/withastro/starlight/pull/3346) [`63e6500`](https://github.com/withastro/starlight/commit/63e6500bba62d0bff12ae83ae020743a0703093f) Thanks [@dylantientcheu](https://github.com/dylantientcheu)! - Adds a new `askAi` plugin option to enable the DocSearch Ask AI feature using the ID of your [Algolia Agent Studio](https://docsearch.algolia.com/docs/agent-studio/getting-started/) agent.

  See ["DocSearch configuration"](https://starlight.astro.build/guides/site-search/#docsearch-configuration) in the Starlight documentation for more details, including how to customize other Ask AI options.

## 0.8.2

### Patch Changes

- [#4382](https://github.com/withastro/starlight/pull/4382) [`d44af25`](https://github.com/withastro/starlight/commit/d44af250cb836a454549a43a7b27ce296df05819) Thanks [@delucis](https://github.com/delucis)! - Fixes a documentation example for the `clientOptionsModule` config

## 0.8.1

### Patch Changes

- [#4337](https://github.com/withastro/starlight/pull/4337) [`c5d0a7f`](https://github.com/withastro/starlight/commit/c5d0a7fb0b9788d52d8f5345c6661f18e100359e) Thanks [@moonmeister](https://github.com/moonmeister)! - Fixes DocSearch not loading when its script runs after the page has finished loading, for example when a Content Security Policy requires scripts to be added dynamically

## 0.8.0

### Minor Changes

- [#3572](https://github.com/withastro/starlight/pull/3572) [`292fb17`](https://github.com/withastro/starlight/commit/292fb179cbf6e2cd970ced46359c520aa14a80b4) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Distributes package as JavaScript files with dedicated type declaration files instead of TypeScript source files.

## 0.7.0

### Minor Changes

- [#3644](https://github.com/withastro/starlight/pull/3644) [`0d2e7ed`](https://github.com/withastro/starlight/commit/0d2e7ed74a604b028fcab0c81b4c35c0c9365343) Thanks [@HiDeoo](https://github.com/HiDeoo)! - ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now 0.38.0

  Please use the `@astrojs/upgrade` command to upgrade your project:

  ```sh
  npx @astrojs/upgrade
  ```

## 0.6.1

### Patch Changes

- [#3500](https://github.com/withastro/starlight/pull/3500) [`7700456`](https://github.com/withastro/starlight/commit/770045663c8ca3cc44983dd0d444955eba441243) Thanks [@delucis](https://github.com/delucis)! - This is the first release published with OIDC trusted publishing.

## 0.6.0

### Minor Changes

- [#2578](https://github.com/withastro/starlight/pull/2578) [`f895f75`](https://github.com/withastro/starlight/commit/f895f75b17f36c826cc871ba1826e5ae1dff44ca) and [#2390](https://github.com/withastro/starlight/pull/2390) [`f493361`](https://github.com/withastro/starlight/commit/f493361d7b64a3279980e0f046c3a52196ab94e0) Thanks [@HiDeoo](https://github.com/HiDeoo) and [@delucis](https://github.com/delucis)!  
  ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now 0.32.0

  Please use the `@astrojs/upgrade` command to upgrade your project:

  ```sh
  npx @astrojs/upgrade
  ```

## 0.5.0

### Minor Changes

- [#2822](https://github.com/withastro/starlight/pull/2822) [`e56586a`](https://github.com/withastro/starlight/commit/e56586add37188b43f3f4c8c15883724fe8fdf87) Thanks [@KianNH](https://github.com/KianNH)! - Adds a new `clientOptionsModule` plugin option to support configuring unserializable DocSearch options such as `resultsFooterComponent()`.

  See [“DocSearch configuration”](https://starlight.astro.build/guides/site-search/#docsearch-configuration) in the Starlight docs for more details.

## 0.4.0

### Minor Changes

- [#2612](https://github.com/withastro/starlight/pull/2612) [`8d5a4e8`](https://github.com/withastro/starlight/commit/8d5a4e8000d9e3a4bb9ca8178767cf3d8bc48773) Thanks [@HiDeoo](https://github.com/HiDeoo)! - ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now 0.30.0

  Please use the `@astrojs/upgrade` command to upgrade your project:

  ```sh
  npx @astrojs/upgrade
  ```

### Patch Changes

- [#2664](https://github.com/withastro/starlight/pull/2664) [`62ff007`](https://github.com/withastro/starlight/commit/62ff0074d9a3f82e46f5c62db85c04d87ff5e931) Thanks [@HiDeoo](https://github.com/HiDeoo)! - Publishes provenance containing verifiable data to link a package back to its source repository and the specific build instructions used to publish it.

## 0.3.0

### Minor Changes

- [#2589](https://github.com/withastro/starlight/pull/2589) [`d4cf8cc`](https://github.com/withastro/starlight/commit/d4cf8cc5633dc87474f943657ec4846e821f7f5b) Thanks [@delucis](https://github.com/delucis)! - Adds support for some more of the DocSearch component’s configuration options

## 0.2.0

### Minor Changes

- [#1923](https://github.com/withastro/starlight/pull/1923) [`5269aad`](https://github.com/withastro/starlight/commit/5269aad928773ae08b35ba8e19c0f2832d0d2c89) Thanks [@HiDeoo](https://github.com/HiDeoo)! - ⚠️ **BREAKING CHANGE:** The minimum supported version of Starlight is now 0.28.0

  Please use the `@astrojs/upgrade` command to upgrade your project:

  ```sh
  npx @astrojs/upgrade
  ```

## 0.1.1

### Patch Changes

- [#2009](https://github.com/withastro/starlight/pull/2009) [`1e8bfe4`](https://github.com/withastro/starlight/commit/1e8bfe4b7bb8e958ce22e65c4719e7f281cd6e88) Thanks [@delucis](https://github.com/delucis)! - Updates Docsearch packages to 3.6.0

## 0.1.0

### Minor Changes

- [#1168](https://github.com/withastro/starlight/pull/1168) [`8155d1a`](https://github.com/withastro/starlight/commit/8155d1a27c5a783c0abdfb6ce1ec066c6926290d) Thanks [@delucis](https://github.com/delucis)! - Adds a Starlight plugin to support using Algolia DocSearch as the Starlight search provider.
