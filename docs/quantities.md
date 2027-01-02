# Quantities and money in Design Lab

Open `#quantities` to explore decimal strings. The initial examples convert 1.25 kg to 1250 g and parse USD 1.20 as 120 minor units. Changing currency reinterprets the input without exchanging funds. Precision loss is rejected. Packaging conversions need product data unavailable in this example.

The English and Vietnamese views group the integer part for reading. The input, exact output and fractional digits stay independent of locale. The two results use separate live regions. To check announcements manually, tab through all five controls, change a unit to case, then restore kg. Check that the new warning and recovered value are spoken without moving focus.

## Source and verification

The Lab imports the unmodified TypeScript entry point from [TubaTek Quantities](https://github.com/tubatek/quantities/tree/798a7f567fa157cde6dc8db1ae67cd172d865310). The upstream package manifest sets `private: true`. Only ts/index.ts and LICENSE are vendored under apps/lab/vendor/quantities. This revision has no NOTICE. The Lab includes the Apache-2.0 license in its expandable license section. The UI package is unchanged.

Run the first check offline with Node alone. After installing the locked dependencies and Playwright browsers, build and test the Lab.

```sh
node scripts/verify-quantities.mjs
npm run tokens
./node_modules/.bin/vue-tsc --noEmit
./node_modules/.bin/vite build
./node_modules/.bin/playwright test tests/quantities.spec.mjs --workers=1
```

The verifier pins SHA-256 for both files. To update, review a public main commit, copy the two Git blobs without newline conversion, check for new notices, and update both the revision and hashes. Recheck the decimal grammar, dimension rules, currency scales and default precision rejection before upgrading.
