# TubaTek Design System

**[Open the live Design Lab](https://tubatek-design-system.pages.dev/)** · [Components](https://tubatek-design-system.pages.dev/#core) · [Data grid](https://tubatek-design-system.pages.dev/#grid) · [Frameworks](https://tubatek-design-system.pages.dev/#integration) · [Developer portal](https://tubatek-design-system.pages.dev/#portal)

[![UI CI](https://github.com/tubatek/design-system/actions/workflows/npm-publish.yml/badge.svg?branch=main)](https://github.com/tubatek/design-system/actions/workflows/npm-publish.yml) [![JS Brotli size](docs/dashboard/size.svg)](docs/dashboard/) [![DataGrid mount p95](docs/dashboard/latency.svg)](docs/dashboard/) · **[Quality dashboard](docs/dashboard/)** · [Testing guide](docs/quality.md)

TubaTek provides Vue components, design tokens and framework adapters for business applications. Install [@tubatek/ui 1.0.1](https://www.npmjs.com/package/@tubatek/ui/v/1.0.1) or follow the [npm and CDN guide](docs/distribution.md). See [releases](https://github.com/tubatek/design-system/releases) for published versions. Sprint records describe the project at each milestone.

The project uses [Apache-2.0](LICENSE). See [brand exclusions](NOTICE) and [third-party licenses](THIRD_PARTY.md).

## Accessibility testing for v1.0.0

The [v1.0.0 release review](https://github.com/tubatek/design-system/blob/099cf4f6f459b4c38b8b8e8426e879949c7fdf63/docs/release-review.md) records listening tests with NVDA on Windows and automated WebKit checks for Forms and Grid. VoiceOver on a physical Mac remains untested. See the [accessibility matrix](docs/wcag-22.md) for coverage and limitations.

## Documentation and local demos

[Blueprint](docs/blueprint.md) · [12-month roadmap](docs/roadmap.md) · [72-item backlog](docs/backlog.csv) · [DS-01 acceptance](docs/ds-01.md) · [Mobile preview](docs/mobile.png)

[Release review (72/72)](docs/release-review.md) · [Evidence and test limitations](docs/acceptance.md) · [DS-12 release candidate](docs/ds-12.md) · [Screen reader results](docs/assistive.md) · [SBOM](docs/rc/build.cdx.json)

[DS-11 CLI, MCP and AI](docs/ds-11.md) · [Developer portal](http://127.0.0.1:4186/#portal)

[DS-10 integration APIs](docs/ds-10.md) · [Vue, React and Web Components](http://127.0.0.1:4186/#integration)

[DS-09 localization APIs](docs/ds-09.md) · [Accessibility](http://127.0.0.1:4186/#access) · [WCAG matrix](docs/wcag-22.md)

[DS-08 chart APIs](docs/ds-08.md) · [Dashboard](http://127.0.0.1:4186/#analytics)

[DS-07 business patterns](docs/ds-07.md) · [Sales invoices](http://127.0.0.1:4186/#business)

[DS-06 shell API](docs/ds-06.md) · [App shell](http://127.0.0.1:4186/#shell) · [Standalone responsive shell](http://127.0.0.1:4186/shell-example.html)

[DS-05 grid API](docs/ds-05.md) · [10,000-invoice grid](http://127.0.0.1:4186/#grid)

[DS-04](docs/ds-04.md) · [Forms](http://127.0.0.1:4186/#forms) · [Brand assets](docs/identity.md)

[Core UI and installation](docs/ds-03.md) · [Core components](http://127.0.0.1:4186/#core)

[DS-02 theme API](docs/ds-02.md) · [Theme Studio](http://127.0.0.1:4186/#theme) · [Icons](http://127.0.0.1:4186/#icons) · [Layout](http://127.0.0.1:4186/#layout)

[![TubaTek Design Lab in English](docs/lab.png)](https://tubatek-design-system.pages.dev/)

The Lab starts in English and remembers your language and theme in this browser. [Preview checks and screenshot instructions](docs/live-lab.md).

## Run the Lab

Use Node.js 22.12+ or 24 and npm from the repository root.

```sh
npm ci
npm run dev
```

See the [1.1.0 theme guide](docs/themes.md) and [changelog](CHANGELOG.md). Open the [Design Lab](http://127.0.0.1:4186/). English is the default. Select VI for Vietnamese. Press Ctrl+K or Cmd+K, search for `ocean-600` and press Enter. Select a token to copy its CSS variable. Try the invoice in Playground.

## Use tokens in an application

Run `npm run tokens` and copy `dist/tokens/tokens.css` to your static directory. The accompanying JSON preserves the source structure for tooling. Typography uses system fonts.

```html
<link rel="stylesheet" href="./tokens.css">
<section data-tt-theme="dark" style="background:var(--tt-surface);color:var(--tt-ink);padding:var(--tt-space-4);font:var(--tt-type-body)">
  Invoice awaiting payment
</section>
```

After editing `foundations.json`, regenerate the tokens and reload the Lab. Keep generated files out of commits.

## Verification

```sh
npx playwright install chromium firefox webkit
npm run verify
```

Verification builds `dist/lab`, runs tests on port 4187 on Windows or 4188 on Linux and audits dependencies. Run `npm run preview` after tests stop. Publishing requires a separate [release workflow](docs/distribution.md). Include required notices for Vue and other third-party dependencies before distribution.
