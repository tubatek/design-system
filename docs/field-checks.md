# v1.0.0 field worksheets

Keep separate private copies. Record only participant IDs, devices, software versions, times and results. Exclude passwords, customer data and session logs.

## DS-11F · Original worksheet

[AI trials were accepted](acceptance.md#ds-11f). For supplementary human research, share this section separately with A and B.

Each first-time participant needs Node 22.12+ or 24, npm, Git and registry access. Prepare a clean checkout in a fresh directory without existing dependencies or demos.

~~~sh
git clone --depth 1 --branch v1.0.0 https://github.com/tubatek/design-system.git
cd design-system
node -v
npm -v
~~~

Start timing when you begin reading the [Quickstart](ds-11.md#quickstart). Work independently without seeing the other results. Include installation and build time.

~~~sh
npm ci
npm run build
npm run tt -- create demo
npm run tt -- check demo/Example.vue
cd demo
npm install
npm run build
npm run dev
~~~

1. Open the printed URL. Click TubaTek and stop when 0 becomes 1. Each participant has 15 minutes. Score individually.
2. Separately, open a second terminal at the repository root, run `npm run dev`, open [Portal](http://127.0.0.1:4186/#portal), search for invoice and replace demo/Example.vue with the example. Inspect the demo, stop its server with Ctrl+C and repeat `npm run build` in demo.
3. Record the time and step for any blocker or assistance. Preserve first results even after successful retries.

~~~text
Participant A or B / date / OS / Node / npm
Start / finish / minutes and seconds
Build success / counter 0 → 1
Invoice visible / rebuild
Errors or assistance
~~~

## DS-09B · Supplementary Mac worksheet

The founder [accepted NVDA and WebKit](acceptance.md#ds-09b). VoiceOver on a physical Mac remains untested. Use this worksheet when a device is available.

In a clean checkout run `npm ci` and `npm run dev`. Open Safari and choose English in the Lab. Enable VoiceOver with Command+F5 or Accessibility settings. If VoiceOver captures arrows, interact with the grid using Control+Option+Shift+Down. Record actual keys and blocked steps.

1. In [Forms](http://127.0.0.1:4186/#forms), select Validate with empty fields. Record first field, required error, focus and announcement count.
2. Enter Demo and used@example.com. Search for `da nang`, select Da Nang by keyboard and enter 2027-02-01 and 20000. Validate. Change to test@example.com and validate again. Record duplicate email and Validated separately.
3. Open [Grid](http://127.0.0.1:4186/#grid). Sort and listen for column and direction. Restore original order. Select INV-00001 and check ID, row, column and selection. Try [DS-09](ds-09.md) navigation.
4. Open Edit Note INV-00003. Listen for the dialog and Note field. Save Checked and inspect focus. Reopen, type Ignore, cancel and confirm Checked remains. Record repeated speech and focus loss. Restore the original VoiceOver setting.

~~~text
Date / macOS / Safari / VoiceOver / language
Record steps 1–4 separately
Action | actual speech | count | focus | pass/fail/untested
~~~

## DS-12E

The founder approved the following scope on 30 December 2026. This decision record carries no digital signature.

| Item | Result |
|---|---|
| Package | @tubatek/ui@1.0.0 |
| Release commit | 6e04e2dd76213731d550ef9152d0647deec9f3a8 |
| SHA-256 tarball | 158ce1511db4aee8efc991f2fe70948f026125bcb7aaabfdc3fd8fc1ffe245c2 |
| [DS-09B](acceptance.md#ds-09b) | NVDA and WebKit accepted. VoiceOver on a physical Mac remains untested. |
| [DS-11F](acceptance.md#ds-11f) | Two independent Codex AI sessions accepted. |
| Backlog | 72/72 closed with no open P0 items. |
