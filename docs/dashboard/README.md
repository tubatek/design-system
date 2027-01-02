# TubaTek UI quality dashboard

**@tubatek/ui 1.1.0** · [CI and security reports](https://github.com/tubatek/design-system/actions/workflows/npm-publish.yml) · [Snapshot data](history.json) · [Methodology](../quality.md)

The bars show a share of the release budget. Each column starts at zero. Lower latency and smaller assets leave more headroom.

## Performance

![Grid latency against release budgets](performance.svg)

Version | Page p95 ms | Mount p95 ms | Filter p95 ms | Grid scenario JS coverage %
---|---:|---:|---:|---:
1.0.0 | 42.8 | 25.4 | 2.3 | 34.24
1.0.1 | 39.9 | 9.5 | 3.2 | 34.08
1.0.2 | 30 | 5.5 | 2 | 33.98
1.1.0 | 42.3 | 12.3 | 4.4 | 33.98

1,000 synthetic invoices, up to 24 rendered rows. The mount interval is part of page readiness. Coverage is scoped to the loaded root JS during this scenario.

## Bundle size

![Compressed delivery sizes against release budgets](bundle.svg)

Version | JS B | gzip B | Brotli B | CSS B | gzip B | Brotli B
---|---:|---:|---:|---:|---:|---:
1.0.0 | 43615 | 12928 | 11443 | 17893 | 4247 | 3639
1.0.1 | 43814 | 12986 | 11507 | 17893 | 4247 | 3639
1.0.2 | 43959 | 13052 | 11562 | 17893 | 4247 | 3639
1.1.0 | 43958 | 13052 | 11563 | 18471 | 4373 | 3730

Version | Package TAR B | npm tgz B | Estimated TAR Brotli B
---|---:|---:|---:
1.0.0 | 137216 | 27511 | 23689
1.0.1 | 137216 | 27634 | 23782
1.0.2 | 137216 | 27710 | 23860
1.1.0 | 145920 | 29927 | 25677

## Release checks

Maximum p95 times in ms · page 200 / mount 100 / filter 25. Minimum scenario coverage 30%.

Maximum raw, gzip and Brotli bytes · JS 49000 / 14500 / 13000 · CSS 20000 / 4800 / 4200 · npm tgz 31000.

## Other evidence

Group | Where to look
---|---
Security | Gitleaks, dependency audit and release checksums in verify
Code quality | Vue and TypeScript maintainability report in the job summary
Compatibility | Node 22 and 24, packed consumer, framework adapters, Chromium, Firefox and WebKit
Reliability | Node coverage summary, browser tests, keyboard and accessibility checks

The first snapshot was measured retrospectively against the reviewed 1.0.0 archive. Compare timings on similar hosts. Snapshot versions are review candidates until listed in [GitHub releases](https://github.com/tubatek/design-system/releases).
