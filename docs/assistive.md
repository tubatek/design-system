# DS-09B · Evidence for 1.0.0-rc.1

## Windows

Portable [NVDA 2026.3.3](https://www.nvaccess.org/download/) used an installer with a valid NV Access Limited signature. Playwright drove Firefox Nightly 153.0 in the English Lab. Results came from NVDA Speaking events. The run excluded audio quality assessment and independent testing by a blind participant. The first run lost foreground and was discarded. Firefox stayed in front for the rerun. Raw logs are excluded from the repository.

| Step | Observation |
|---|---|
| Submit empty Forms | Customer name, edit, required, invalid entry, Required |
| Enter Demo and used@example.com, search for `da nang` and press Enter | City, combo box, collapsed |
| Submit 2027-02-01 and VND 20000 | Email already in use once |
| Change to test@example.com and resubmit | Validated once |
| Select first Grid cell and press Space | Select INV-00001, row 2, column 1, then selected |
| Right arrow and Ctrl+End | Invoice, column 2 then Note, row 10001, column 6. Header counts as row 1 |
| F2, Checked, Enter then F2, Ignore, Escape | Checked announced again. Ctrl+Home returned to row 2, column 1 with selection intact |

## Post-RC checks

The Windows table covers only the archived RC. See [updated evidence](acceptance.md) for the dialog version.

## Safari on iPhone or iPad

1. Connect both devices to trusted private Wi-Fi. Run `npm run build`. On Windows find the Wi-Fi IPv4 address with `ipconfig` and substitute it in `node scripts/voiceover.mjs 192.168.1.25`.
2. Open the printed URL in Safari. The server exposes only the built Lab over HTTP for 15 minutes. Keep the random URL private. Avoid port forwarding and public networks. Use synthetic data. Stop with Ctrl+C. If peer traffic is blocked, use a private network that allows it.
3. Open Settings → Accessibility → VoiceOver. Follow [Apple’s gesture guide](https://support.apple.com/guide/iphone/learn-voiceover-gestures-iph3e2e2281/ios). Swipe left or right to navigate and double-tap to activate. Record device, OS, voice and language.
4. Repeat Forms steps above. Record error focus, label clarity, duplicate announcements and whether Validated follows correction.
5. Replace #forms with #grid. Inspect headers, sort, select and check position and state. In the post-RC Lab restore original order and double-tap Edit Note INV-00003. Verify the dialog name and Note focus. Save Checked and verify value and focus. Reopen, enter Ignore, cancel and reopen to confirm Checked. Record blockers. VoiceOver double-tap and mouse dblclick are different actions.
6. Record actual speech and outcomes per step using fixtures. Retest every fix.

Loopback WebKit at 390 × 844 with touch opened Forms and Grid. Real-device VoiceOver and macOS keyboard behavior remain unverified by this test. Original instructions specified macOS and DS-09B called for NVDA and VoiceOver. Record each platform separately. Avoid product-wide WCAG claims.
