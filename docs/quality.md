# Evaluating @tubatek/ui

[Public dashboard](dashboard/) · [Release checks](https://github.com/tubatek/design-system/actions/workflows/npm-publish.yml) · [Package and CDN verification](distribution.md)

Read the workflow summary for a specific commit. The CI badge follows main. The other two badges show the last reviewed version snapshot. They can differ from a fresh Linux CI measurement.

## What the checks cover

1. **Performance.** Chromium loads the reviewed CSS, root module and production Vue peer via local request interception. At 1280 × 800 it mounts a virtualized TtDataGrid with 1,000 synthetic rows and two columns. Page readiness runs from navigation through the first checked layout. Mount starts just before creating the Vue app. Both use nearest-rank p95 over 20 reloads. Filtering alternates between one result and the full list. It verifies the first row ID and layout after each change, discards two warmups per load and reports p95 over 400 updates. No internet latency or guaranteed screen paint is measured.
2. **Bundle size.** The JS entry and stylesheet are measured separately as delivered, without Vue or optional adapters. gzip and Brotli are Node compression estimates. The npm tgz is the actual reviewed archive. TAR includes headers and padding. Raw TAR and estimated TAR Brotli sizes are also recorded.
3. **Security.** Checksum-pinned Gitleaks scans Git history, package files and release artifacts. npm audit blocks known vulnerabilities at low severity or higher. The verify job compares the frozen archives, SBOM and CDN artifacts with release inputs. Review the full log for findings.
4. **Maintainability.** The TypeScript AST report ranks functions in UI TypeScript and Vue script blocks by loops, conditionals, cases and catches. It excludes nested function decisions and counts identical function bodies of 120 characters or more. Formatting differences can hide duplicates. Templates, styling and semantic duplication need separate review.
5. **Compatibility.** Both Node 22 and 24 build and check the packed UI in Chromium. The Node 24 job runs Lab tests in Chromium, Firefox and WebKit. Check the [consumer fixture](../scripts/adapters.ts) for Vue, React, custom elements and MFE integration. Browser emulation does not establish physical device or screen reader support.
6. **Reliability.** Read Node test coverage separately from the DataGrid scenario. A separate Chromium load collects V8 executed source offsets in the root JS, including module initialization, grid mount, filter and unmount. This narrow measure cannot describe all components. Inspect the existing keyboard, accessibility, token, distribution and browser tests for behavior.

## Reproduce locally

Use Node 24.11.1 and npm 11.18.0 from a clean checkout. The full verification requires registry access. CI installs Linux browser dependencies and runs the secret scans separately.

```sh
npm ci --ignore-scripts
npx playwright install chromium firefox webkit
npm run verify
node --experimental-test-coverage --test tests/*.test.mjs
node scripts/ui-quality.mjs
node scripts/ui-dashboard.mjs --gate
```

## Release policy

The [budgets](../scripts/ui-budgets.mjs) allow roughly 10–16% compressed asset growth from the first snapshot. Latency ceilings are intentionally wider for shared runners. A 30% scenario coverage floor helps detect a shrinking exercise. These are initial project policies. Review changes with measurements. The maintainability ranking is informational.

Both jobs must succeed before release. Missing measurements, exceeded limits, a changed archive digest or byte counts, stale graphics and insufficient DataGrid coverage block verification. A dispatch still needs its reviewed checksum and the existing release and npm approvals.

Follow the [distribution procedure](distribution.md) for intentional releases. The package identity uses `uiVersion`, independently of the private workspace version. After building and verifying the RC, `npm run prepare:ui` includes snapshot recording. It appends only a new version and regenerates both charts and badges. Review the generated files together with the archive and CDN checksum changes. Existing versions are immutable in the recorder. CI checks without writing. The current publisher remains pinned to v1.0.0. Review its version pins and CDN scripts explicitly before enabling another release.

Use `node scripts/ui-dashboard.mjs --render` to regenerate visuals from saved data, and `--check` to validate consistency without launching Chromium. The initial Windows sample is retrospective. Compare latency only on similar hosts and browser builds.
