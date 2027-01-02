# Responsive shell verification

The [DS-06 usage guide](../ds-06.md#standalone-responsive-example) links to the standalone Lab entry. The example uses synthetic Studio and Sandbox workspaces and runs without a backend. Task commits are identified by the F1–F3 references in the Git history for this record.

| ID | Requirement and dependency | Files and acceptance |
| --- | --- | --- |
| F1 | Audit layout and navigation. Depends on the existing Vue UI and DS-06 contract. | [AppShell](../../packages/ui/AppShell.vue), [Dialog](../../packages/ui/Dialog.vue), [Locale](../../packages/ui/Locale.vue), [UI styles](../../packages/ui/style.css), [baseline spec](../../tests/shell.spec.mjs). Identify the reusable shell, breadcrumb, routing, direction and responsive APIs and the focus gaps a standalone host must cover. |
| F2 | Provide a generic responsive shell using existing components. Depends on F1, Vue, Vite and generated tokens. | [Composition](../../apps/lab/ShellExample.vue), [entry](../../apps/lab/shell-example.html), [bootstrap](../../apps/lab/shell-example.ts), [Lab link](../../apps/lab/Workspace.vue), [Vite entries](../../vite.config.mjs), [preview allowlist](../../scripts/lab-preview.mjs). The built Lab opens a standalone example with one named main, real hash navigation and Back, visible theme and direction controls, and desktop and narrow navigation. |
| F3 | Verify accessibility in Chromium and document use. Depends on F2, Playwright and axe. | [Focused spec](../../tests/shell-example.spec.mjs), [usage](../ds-06.md), [README](../../README.md). Verify keyboard skip and focus, modal focus wrap and restore, responsive reflow at 320px, dark theme, RTL and axe in both menu states. Keep component exports and signatures compatible. |

## Executed checks and evidence

| ID | Evidence | Result |
| --- | --- | --- |
| F1 | Source inspection by a consuming developer, keyboard user and verification maintainer. Also ran the six existing shell cases below. | Existing components cover route resolution, semantics and narrow navigation. Standalone host styles need explicit theme focus indicators on native shell controls. The Lab stylesheet had masked this gap. Six baseline cases passed. |
| F2 | Generated tokens, ran Vue TypeScript checking and built the Vite Lab entrypoints. Verified the built Lab link and standalone route, sidebar placement, deep links, Back and the sample workspace selector in Chromium. | Both HTML entrypoints built, type checking passed and all F2 browser assertions passed. The example adds scoped focus styles and lets Unicode bidi mirror the breadcrumb character. Package files and release inputs stayed untouched. |
| F3 | Ran four standalone cases in Playwright Chromium. Desktop and 320px runs cover light/LTR and dark/RTL. Axe scans both themes on desktop and scans the narrow dialog open and closed. | Four cases passed. The six axe scans reported zero violations for the enabled WCAG A/AA rules. The narrow tests verify sequential Tab, Shift+Tab, Escape, visible focus, dialog bounds and absence of horizontal document overflow. |

Run from the repository root after installing locked dependencies and Playwright Chromium. The browser run used a local preview port and a dedicated temporary output directory. The commands below use the repository preview defaults.

```sh
npm run tokens
npm exec -- vue-tsc --noEmit
npm exec -- vite build
npm exec -- playwright test --project=chromium 'shell(-example)?\.spec\.mjs$'
```

The verification used Node 24.11.1, Playwright 1.62.1 and Chromium 151.0.7922.34. Desktop coverage uses 1024px. The standalone spec targets Chromium. Screen reader, physical device and resizing an already-open modal across the container breakpoint remain outside the automated coverage. An inherited breakpoint limitation is that Escape can attempt to restore focus to a menu trigger that became hidden after resizing.

## Rollback

- F1 corrects the container-width wording in the usage guide. Reverting that documentation has no runtime effect.
- F2 remove the standalone files, the Lab link, the Vite entry and the corresponding preview allowance together.
- F3 revert the standalone spec and documentation links together with F2 when removing the example. The existing shell spec remains the baseline.
