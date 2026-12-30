# TubaTek UI v1.0.0 acceptance · 30 December 2026

**72/72 items closed for v1.0.0.** The founder approved acceptance on 30 December 2026. No P0 remains open in the [backlog](backlog.csv). Separate evidence decisions apply to [DS-09B](#ds-09b) and [DS-11F](#ds-11f).

## Verification scope

[v1.0.0](https://github.com/tubatek/design-system/releases/tag/v1.0.0) points to 6e04e2dd76213731d550ef9152d0647deec9f3a8. Only @tubatek/ui@1.0.0 shipped as stable. The catalog and internal tools retain the RC baseline. All eight [RC checksums](rc/SHA256SUMS) matched.

A clean Windows `npm run verify` passed four distribution tests, eight other Node tests, 147 Playwright tests across Chromium, Firefox and WebKit, adapters, rollback and 22 pages with enlarged and spaced text. npm audit reported zero findings at the time. A separate automated CLI trial created and built a demo, advanced the counter from 0 to 1, inserted TtDocument and rebuilt. Full WCAG 2.2 AA conformance remains unverified.

## Recording results

Keep a separate record per run with commit, uncommitted diff, timestamp, tester, device, OS, browser, language, tool versions and error codes. Preserve [frozen RC evidence](ds-12.md). Local dist packages can share RC filenames with different hashes. Keep them out of distribution.

## DS-09B

Use fixtures and the [Forms and Grid scenarios](assistive.md). Record speech, focus, result and reproduction steps separately.

On 30 December 2026 a tester listened to the English Lab at de1741e on Windows with Firefox Nightly 153.0 and portable NVDA 2026.3.3. Windows UI Automation and keyboard actions ran with logging disabled. Only the successful dialog run after foreground verification counted. The tester confirmed one announcement per step. The table summarizes observations.

| Step | NVDA and Firefox | VoiceOver |
|---|---|---|
| Empty submission repeated on request | Customer name focused. Error heard once on confirmation | Untested |
| Select Da Nang and submit duplicate email | Email focused. Heard Email already in use | Untested |
| Correct email and resubmit | Heard Validated | Untested |
| Select INV-00001 | Heard ID, row, column and selected | Untested |
| Edit Note INV-00003 and save Checked | Heard dialog name, ID and Checked. Focus returned to cell | Untested |
| Reopen, enter Ignore and cancel | Heard Checked. Focus returned to original cell | Untested |

**The founder accepted NVDA and WebKit for DS-09B in v1.0.0.** The original requirement specified NVDA and VoiceOver. In addition to live Windows listening, Playwright WebKit ran the extracted v1.0.0 Lab build over loopback. Checks covered empty, duplicate and valid submissions, INV-00001 selection, saving Checked, canceling Ignore and restoring INV-00003 note focus.

**VoiceOver on a physical Mac remains untested.** WebKit checked UI behavior and focus only. No Apple device speech evidence exists. Post-RC NVDA listening did not separately assess sorting, City selection or every shortcut. Use the [supplementary worksheet](field-checks.md) for future trials. This decision grants no WCAG certification.

Isolate Firefox to the loopback Lab. Start portable NVDA with `--disable-logging`. Listen live without recording or Speech Viewer. Verify foreground before each action. Discard interrupted trials and isolate the session before repeating. Test F2, Enter, Escape and Tab to Save and Cancel. Check focus stays in the dialog until close.

## DS-11F

**Founder-approved for v1.0.0.** Two independent Codex AI sessions replaced the original requirement for two first-time participants. These measurements cannot establish onboarding times for human developers.

On 30 December 2026 (UTC+7) each session cloned v1.0.0 independently on the same Windows machine with Node 24.11.1 and npm 11.18.0. Neither saw the other’s results. Timing started before reading and included installation, build and advancing the TubaTek button from 0 to 1. Both finished under 15 minutes without resetting the timer. Both then copied the Portal invoice into demo/Example.vue, confirmed a VND 10 total and rebuilt successfully.

| AI | Playwright browser | Start | Counter at 1 | Duration |
|---|---|---|---|---|
| Codex A | Chromium | 23:10:22.488 | 23:11:33.408 | 70.920 seconds |
| Codex B | Edge | 23:10:33.040 | 23:11:19.264 | 46.224 seconds |

A adjusted PowerShell port arguments. B skipped the install audit, initially looked for App.vue and clicked Save before finding the counter. Both used separate ports without assistance. This trial exercised the tagged CLI and RC catalog. npm package installation was checked separately.

## DS-12C, E, F

- **DS-12C · Scope approved.** The founder confirmed Apache-2.0 rights for original source, tokens and documentation, Copyright 2026 TubaTek. Logos and trademarks are excluded. Preserve third-party terms under [NOTICE](../NOTICE), [inventory](ds-12.md) and [THIRD_PARTY](../THIRD_PARTY.md).
- **DS-12E · Accepted on 30 December 2026.** DS-09B and DS-11F remained open by exception at release. The founder subsequently accepted two independent Codex trials and NVDA plus WebKit, then approved @tubatek/ui@1.0.0 with no open P0 items. The [decision record](field-checks.md#ds-12e) identifies the commit and checksum. Approval applies only to v1.0.0.
- **DS-12F · Published and verified.** [Workflow 52732681841](https://github.com/tubatek/design-system/actions/runs/52732681841) completed. The npm archive matched the [approved SHA-256](../.github/npm-release.sha256). Registry metadata confirmed latest 1.0.0 and provenance. Clean installation, lockfile SHA-512 and Vue, MFE, React and Web Component imports passed. `npm run cdn:verify` checked jsDelivr bytes, CSS and clicks. The release includes two SBOMs and a checksum manifest.

## Windows pre-release history

Changes based on 169f3db passed build, 8/8 Node tests, Quickstart, consumer checks, zoom on 22 pages and 144/144 Playwright tests. An additional grid-dialog run passed 3/3 for Tab, cancellation and axe in Vietnamese. All three engines passed simulated touch at 390 × 844. scripts/access-review.mjs passed 22 pages per text size and spacing mode. npm audit was clean.

`npm run rc` verified the API, private build installation and rollback to 0.11.0. Trial SHA-256 was 3caabfc9c71c033714a7b7cc1e4bdac8273c577a2de257bc0fdc7d838e28e73a. All eight archived checksums matched. These checks measured no live speech.
