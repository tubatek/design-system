# TubaTek Design System · Blueprint

## Goals and scope

ERP users need to identify the next action, read figures accurately and understand consequences before confirming. Developers need consistent interface decisions across independently released apps. The first scenario follows a staff member who reviews an invoice, distinguishes outstanding from overdue and records payment. The Lab simulates changes in memory.

| Layer | Responsibility | Milestone |
|---|---|---|
| Foundations | Framework-independent values, roles, CSS and JSON | DS-01 |
| Design Lab | Search, scenarios, downloads and guidance | DS-01 and every sprint |
| Theme | Container scopes, approved marks and colors, density | DS-02 |
| Controls | Behavior, keyboard actions, notifications and Vue bindings | DS-03–04 |
| Enterprise UI | Grids, layouts, business workflows and reports | DS-05–08 |
| Integration | Accessibility, MFE contracts, adapters and tools | DS-09–11 |
| Product | Speechy owns business APIs, permissions, data, configuration and support | Product repository |

TubaTek MFE manages application lifecycles. The design system must also work independently. TubaTek ERP and Speechy consume it. The DS-12 plan proposed publishing shared tokens, controls, adapters and documentation with founder approval for each package and license. Exclude customer data, private configuration, trademarks and proprietary workflows.

## Design principles

1. Give each region a heading, status and prominent primary action. Preserve filters on return. Explain unavailable actions.
2. Use the approved layered T and indigo for branding. Use slate for hierarchy and teal, amber and rose with explicit status labels. Always pair color with another cue.
3. Use system fonts and check Vietnamese accents. Prefer rem units, a 4px spacing grid, tabular digits and right-aligned numbers. State units and distinguish missing values from zero. Test long labels such as “Accounts receivable adjustment”.
4. Distinguish empty, loading, retryable error and denied states. Identify the target and consequences of destructive actions. Wait for business confirmation before reporting success.
5. Target WCAG 2.2 AA from the first sprint. Check contrast, focus, reading order, zoom, touch and keyboard behavior with each change. DS-09 covers complete workflows and assistive technology.

## Technical workflow

`packages/tokens/foundations.json → scripts/tokens.mjs → dist/tokens → Lab and applications`

- Edit the JSON source. Map primitives such as `--tt-color-indigo-600` to semantic roles such as `--tt-action`. Use roles in products. Introduce component tokens when two scenarios demonstrate independent customization needs.
- CSS variables use the tt prefix. JSON preserves references and scales. Bundle any required fonts with the consuming app. Never load external CSS from user input.
- Load CSS once in the shell. Scope themes with data-tt-theme. Shadow roots inherit host variables. Reloading defaults inside each root can override inherited roles.
- DS-02 validates allowed overrides, types and contrast. Clear overrides, cancel requests and apply only current-session results on tenant changes. Enforce each operation on the server. CSS cannot enforce authorization.
- DS-10 defines host and app theme major compatibility, immutable snapshots and unsubscribe functions. Keep customer data out of events. Release styles and listeners on unmount. Pin a compatible version or stop the affected region on mismatch.
- Use fixtures in the Lab. Store language and appearance preferences locally. Keep personal information, credentials and tenant resources out of fixtures, telemetry, screenshots and the MCP catalog.

## Change management

Engineering documents needs, before-and-after examples, screenshots in both themes and consumer impact. The founder approves brand, public contract and release changes. Track supported-version adoption, open accessibility issues, compressed CSS size and quickstart duration. Establish a baseline with the first consumer. Lab usage alone cannot measure adoption.

After v1, use minor releases for additive tokens, patches for compatible fixes and major releases for role removal or renaming. Deprecate for at least one minor release with aliases and a migration table. Archive immutable artifacts, checksums and lockfiles. Pilot one app and check theme, focus and layout. On failure restore matching pinned CSS and UI versions, rerun smoke tests, document the issue and pause rollout.

| Risk | Detection and response |
|---|---|
| Visual drift | Compare identical fixtures at 320, 768 and 1440px and inspect computed styles |
| Illegible brand colors | Reject insufficient contrast and retain default themes |
| Framework coupling | Smoke-test CSS in plain HTML before adapters |
| Limited capacity | Prioritize P0 and assess demand before deferring P1 or less-used adapters |
| Demo data leakage | Generate fixtures, inspect outbound requests and scan for secrets before pushing |

TubaTek designed the geometry, variable names and layouts. See [asset provenance](identity.md).
