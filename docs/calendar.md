# Calendar demo

Open `#calendar` in the Lab. Date labels default to Vietnamese regardless of the shell language. The week starts on Monday. Move by day with horizontal arrows (mirrored in RTL), by week with vertical arrows, and by month with Page Up and Page Down. Home and End move to Monday and Sunday. Enter or Space selects the focused day.

## Date model and references

The selection is a Gregorian civil date in YYYY-MM-DD form. UTC arithmetic and UTC formatting preserve the date across zone changes. Only Today converts the current instant into a local date. The demo accepts no local timestamp input and makes no choice between repeated or missing wall times.

- [ECMA-402, 12th edition, DateTimeFormat](https://402.ecma-international.org/12.0/#datetimeformat-objects) defines the formatting API. The browser supplies locale and time zone data. Exact punctuation can vary.
- [IANA tzdb 2025b, Asia](https://data.iana.org/time-zones/tzdb-2025b/asia) gives UTC+07 for Ho Chi Minh City in 2026. The February 17 boundary falls at 17:00 UTC the previous day.
- [IANA tzdb 2025b, North America](https://data.iana.org/time-zones/tzdb-2025b/northamerica) gives the US rules used by Los Angeles. On March 8, 2026 the clock jumps from 01:59:59 to 03:00. On November 1 both 08:30 UTC and 09:30 UTC map to 01:30. The test uses fixed expectations for these instants.

The demo offers vi-VN and en-US with Asia/Ho_Chi_Minh, UTC and America/Los_Angeles. The reference checks cover the listed 2026 transitions. They do not certify historical or future rules.

## Lunar data boundary

Enable Show lunar date for a selected Gregorian date from 2000-01-01 through 2030-12-31 inclusive. Vietnamese lunar months start on the UTC+7 civil day containing the conjunction. Changing the display zone affects Today while a selected date retains its lunar fields. An unsupported day leaves the Gregorian selection visible with a range message. Lunar dates do not establish official days off or auspicious dates. Future boundaries are projections.

The Lab uses [TubaTek Calendar at 494e2f07a1a07eaf293a0e87c6c6bf04bc3757d7](https://github.com/tubatek/calendar/tree/494e2f07a1a07eaf293a0e87c6c6bf04bc3757d7). The two TypeScript files under packages/calendar-vn/src and the root LICENSE and NOTICE are copied byte for byte to apps/lab/vendor/calendar. The Lab displays the Apache-2.0 license and attribution in the calendar details. No calendar code is added to the UI package.

Run `node scripts/verify-calendar.mjs` offline to check the exact file set and SHA-256 of each file. For an update, compare against the original Git blobs at a reviewed public revision. Review licensing and evidence before changing any expected hashes.

After building the Lab, run `npx playwright test tests/calendar.spec.mjs --workers=1` with the browser engines installed. The Node comparison in the Chromium project checks the adapter against the [independent Skyfield 1.54 and JPL DE421 reference, evidence v2](https://github.com/tubatek/calendar/blob/494e2f07a1a07eaf293a0e87c6c6bf04bc3757d7/docs/evidence.md). This covers 11,323 dates, 384 month starts and 11 leap starts. The expected digest must come from the independent reference. The same document links the fixed examples for Vietnamese New Year on February 17, 2007 (one day before China), leap month six in 2025 and the 2026 New Year boundary. The synthetic adapter fixture tests transport only.

Calendar state is local to the mounted view. A host that changes tenants must remount the view and provide its own verified context. Lab palette changes exercise branding only.
