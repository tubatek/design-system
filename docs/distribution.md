# @tubatek/ui on npm and the CDN

Version 1.0.1 ships one npm package with `react`, `vue-adapter`, `elements`, `mfe` and `style.css` subpaths. Never publish the root workspace. `uiVersion` controls distribution. The root version and lockfile retain the RC build baseline. Preserve `packages/release` and `docs/rc`.

## Minor candidate 1.1.0

Adds [theme selection](themes.md) through the optional `./theme` entry. The release builder compiles it after verifying the frozen RC surface. The npm archive and CDN include the same standalone module. Keep installs pinned below until publication and remote verification.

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
node --test tests/ui-release.test.mjs
version=$(node -p "require('./package.json').uiVersion")
npm publish "./dist/release/tubatek-ui-$version.tgz" --dry-run --offline --ignore-scripts --access public --registry=https://registry.npmjs.org/
~~~

Verification covers the RC, API, rollback, package, adapters, simulated CDN, browser tests, automated accessibility and dependency audit. Match the archive against `.github/npm-release.sha256` and compare CDN files byte for byte with archive contents. For intentional changes run `npm run build`, `npm run rc` and `npm run prepare:ui`. Review the diff, repeat verification and approve the new digest. Never refresh it automatically in CI.

### Patch candidate 1.0.2

The [responsive shell fix](verification/f-responsive-shell.md) restores visible focus after menu dismissal across the container breakpoint. The 1.0.2 candidate includes this change with no pending module overrides. Keep consumer installs on 1.0.1 until the new version is verified on npm and the CDN.

### Unreleased Lab changes

The Lab and source consumer exercise the working UI build. For each module in `.github/ui-unreleased.json`, verification checks the normalized source output against its own SHA-256 and uses the pinned CDN module only for reconstructing the base archive. The whole archive must still match `.github/npm-release.sha256`. The dashboard measures that archive.

## Version PR

Keep the version and archive pin unchanged for work that does not ship package changes. For a release, review the package diff and increment `package.json.uiVersion` once. Use patch for compatible fixes, minor for compatible features and major for breaking changes. Reset lower components to zero. Only stable versions qualify for `latest`. Review API baseline changes separately if the frozen contract would change.

Set `.github/ui-unreleased.json` to the new base with empty modules. Follow the preparation steps above and review the archive checksum, CDN files and dashboard history in the same PR. CI rejects changed bytes at an unchanged version. Merge the bump as a squash or merge commit so the first parent holds the previous version. Complete release review while that merge is still the main tip. Coordinate other merges until registry verification finishes.

## Release approvals

1. Pushes and PRs to main run checks only. Confirm acceptance, rights, commit, final SHA-256, scope ownership and npm version availability. Keep personal records private. Configure [Trusted Publishing](https://docs.npmjs.com/trusted-publishers/) for `tubatek/design-system`, `npm-publish.yml` and `npm-public`. Resolve any initial package setup with the scope owner before tagging. Never share tokens in chat.
2. Open the [workflow](https://github.com/tubatek/design-system/actions/workflows/npm-publish.yml) on main. Leave all inputs empty for verification only. After the main push workflow passes, independently compare its commit and archive digest with the reviewed PR and checksum file. Enter `release_tag` as `v<uiVersion>`, `approved_sha` as the full main commit hash and `approved_sha256` as the 64 lowercase hex digits. Read-only preflight checks the merged PR, current main, push CI and npm metadata. An existing version skips both write jobs and still runs anonymous registry checks. The merge check relies on repository policy for PR reviews. Dispatch approval and environment reviews are separate. If main advances, stop and reassess the release before making another version PR.
3. The `release-public` reviewer checks the commit, logs and archive before GitHub Release and CDN tag creation. Never move a tag or rebuild under it. If jsDelivr propagation lags, diagnose and retry the failed job.
4. After CDN and browser verification, approve `npm-public` separately for OIDC publication with provenance and the latest tag. The read-only registry job downloads anonymously, checks SHA-256 and SHA-512 integrity, installs cleanly and exercises entry points. Confirm both live channels before recording success.
5. Keep consumers on a verified release during failures. Inspect both channels before retrying. Never overwrite published npm versions or tags. Ship code fixes as a new patch.
