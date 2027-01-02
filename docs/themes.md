# Theme selection in 1.1.0

Open **Color palette** in the Design Lab header. Use arrow keys to preview a choice, then Done or Escape to close. Changes apply immediately. The sun and moon control changes light or dark mode independently, including for Midnight palettes.

| Choice | Palette ID | Light action | Accent |
|---|---|---|---|
| Ocean & Gold | ocean-gold | #0066B3 | #FFCD00 |
| Forest & Gold | forest-gold | #006B4F | #F5B800 |
| Ocean & Silver | ocean-silver | #0077A8 | #CBD5E1 |
| Heritage | heritage | #DA251D | #FFCD00 |
| Midnight Ocean | midnight-ocean | #071D33 | #FFCD00 |
| Midnight Forest | midnight-forest | #062B23 | #F5B800 |
| Indigo legacy | indigo | #5B43E0 | #A9A0FF |
| Custom tenant branding | custom | User choice | #FFCD00 |

The default uses Deep Ocean (#003B73) for light links and Midnight Ocean (#071D33) for the dark canvas. Use `--tt-on-accent` on `--tt-accent`. Keep focus, links and selection on their dedicated roles. Use labels and status roles for success, warning and danger even when the brand uses similar hues.

## Upgrade a host

~~~ts
import '@tubatek/ui/style.css'
import {createTheme, palettes, type Theme} from '@tubatek/ui/theme'

const root = document.documentElement
const scope = createTheme(root)
const options = Object.entries(palettes)
const theme: Theme = {palette:'indigo', mode:'light', density:'comfortable'}
scope.apply(theme)
scope.apply({...theme, palette:'custom', colors:{action:'#006B4F'}})
scope.reset()
~~~

The CSS alone selects Ocean & Gold. Existing mode and density calls remain valid. Use `palette:'indigo'` for the prior appearance. An optional `colors.action` overrides the button fill and derives black or white text. Custom requires a six-digit hex action. Invalid calls throw before replacing an active theme. Use a dedicated scope per application. A nested explicit mode starts a new scope, so pass its palette too. See [tenant loading and cancellation](ds-02.md).

The module leaves storage to the host. The Lab keeps `tt-mode`, `tt-lang` and `tt-dir` and adds `tt-palette` and `tt-custom-action`. Missing or invalid preferences fall back to Ocean & Gold. Blocked storage permits in-memory changes. The Lab stores only demo preferences. Production hosts should isolate preferences per tenant and user.

The token explorer shows active semantic values. Downloadable CSS and JSON describe the default foundations. Import the optional module for the other palettes.

## Verification

Run `npm run verify`. The palette tests check foreground pairs at 4.5:1 and focus at 3:1, preserve status colors, and exercise keyboard selection, RTL, reload, denied storage and scoped reset. Verify screen reader announcements and touch target usability on real devices before claiming full WCAG 2.2 AA conformance.
