# @tubatek/ui on npm and the CDN

Version 1.0.1 ships one npm package with `react`, `vue-adapter`, `elements`, `mfe` and `style.css` subpaths. Never publish the root workspace. `uiVersion` controls distribution. The root version and lockfile retain the RC build baseline. Preserve `packages/release` and `docs/rc`.

## Install 1.0.1

[v1.0.1](https://github.com/tubatek/design-system/releases/tag/v1.0.1) targets [npm](https://www.npmjs.com/package/@tubatek/ui/v/1.0.1) and jsDelivr. See [acceptance evidence](acceptance.md).

~~~sh
npm install @tubatek/ui@1.0.1 vue@^3.5
~~~

See the [Vue example](../packages/ui/README.md). Pin the jsDelivr URL to a version. The host supplies Vue. For direct browser use with React, also map `react`, `react-dom` and `react-dom/client`.

~~~html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/tubatek/design-system@v1.0.1/cdn/style.css">
<script type="importmap">
{"imports":{"vue":"https://cdn.jsdelivr.net/npm/vue@3.5.48/dist/vue.esm-browser.prod.js"}}
</script>
<main id="app"></main>
<script type="module">
import {createApp, h, ref} from 'vue'
import {TtButton} from 'https://cdn.jsdelivr.net/gh/tubatek/design-system@v1.0.1/cdn/index.js'
const count = ref(0)
createApp({render: () => h(TtButton, {onClick: () => count.value++}, () => 'Count ' + count.value)}).mount('#app')
</script>
~~~

## Preflight checks

Use Node 24.11.1 and npm 11.18.0 at the repository root.

~~~sh
npm ci --ignore-scripts
npx playwright install --with-deps chromium firefox webkit
npm run verify
npm publish ./dist/release/tubatek-ui-1.0.1.tgz --dry-run --offline --ignore-scripts --access public --registry=https://registry.npmjs.org/
~~~

Verification covers the RC, API, rollback, package, adapters, simulated CDN, browser tests, automated accessibility and dependency audit. Match the archive against `.github/npm-release.sha256` and compare CDN files byte for byte with archive contents. For intentional changes run `npm run build`, `npm run rc` and `npm run prepare:ui`. Review the diff, repeat verification and approve the new digest. Never refresh it automatically in CI.

### Unreleased Lab changes

The Lab and source consumer exercise the working UI build. Version 1.0.1 includes the ComparisonChart WebKit fix. It batches resize updates in animation frames and cancels pending work on unmount. For each module in `.github/ui-unreleased.json`, verification checks the normalized source output against its own SHA-256 and uses the published CDN module only for reconstructing the pinned 1.0.1 archive. The whole archive must still match `.github/npm-release.sha256`. The dashboard measures that published archive.

Before preparing a new version, review the pending changes, update the version pins described in the release guide and set the manifest base to the new version with an empty modules object. Preparation is blocked while a pending module could be replaced by its published counterpart.

## Release approvals

1. Pushes and PRs to main run checks only. Confirm acceptance, rights, commit, final SHA-256, scope ownership and npm version availability. Keep personal records private. Configure [Trusted Publishing](https://docs.npmjs.com/trusted-publishers/) for `tubatek/design-system`, `npm-publish.yml` and `npm-public`. Resolve any initial package setup with the scope owner before tagging. Never share tokens in chat.
2. Open the [workflow](https://github.com/tubatek/design-system/actions/workflows/npm-publish.yml) on main. Leave both fields blank for verification. For 1.0.1 use `release_tag=v1.0.1` and the approved 64-character `approved_sha256` from `.github/npm-release.sha256`.
3. The `release-public` reviewer checks the commit, logs and archive before GitHub Release and CDN tag creation. Never move a tag or rebuild under it. If jsDelivr propagation lags, diagnose and retry the failed job.
4. After CDN and browser verification, approve `npm-public` separately for OIDC publication with provenance and the latest tag. The read-only registry job downloads anonymously, checks SHA-256 and SHA-512 integrity, installs cleanly and exercises entry points. Confirm both live channels before recording success.
5. Keep consumers on a verified release during failures. Inspect both channels before retrying. Never overwrite published npm versions or tags. Ship code fixes as a new patch.
