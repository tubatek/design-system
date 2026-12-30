# WCAG 2.2 A and AA review matrix

Scope covers Design Lab 0.9.0 and its UI examples against [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/). Reassess actual product workflows independently. WCAG 2.2 removed 4.1.1.

**E** indicates technical evidence or code review within scope. **R** requires further review. **N** means the criterion does not apply to current content. Evidence alone cannot establish conformance. Short names refer to matching [test files](../tests). See the [test record](ds-09.md).

| Criterion | Scope | Status | Evidence or remaining work |
|---|---|---|---|
| 1.1.1 A | Non-text content | R | studio checks 20 icon names. analytics provides tables. Review chart descriptions with assistive technology |
| 1.2.1 A | Audio-only and video-only | N | No recorded media |
| 1.2.2 A | Recorded captions | N | No video |
| 1.2.3 A | Video alternatives | N | No video |
| 1.2.4 AA | Live captions | N | No streams |
| 1.2.5 AA | Recorded audio descriptions | N | No video |
| 1.3.1 A | Structure and relationships | R | forms, grid and shell check labels, columns and landmarks. Listen for header associations during scrolling |
| 1.3.2 A | Meaningful sequence | R | access checks RTL tab order. Listen to mobile content and document order |
| 1.3.3 A | Sensory cues | E | Written grid shortcuts and labeled confirmations with identifiers |
| 1.3.4 AA | Orientation | E | No orientation lock. lab and zoom cover portrait and landscape |
| 1.3.5 AA | Input purpose | E | Forms specify organization and email for fictional customers |
| 1.4.1 A | Use of color | E | core provides status labels. analytics includes bars, lines and tables |
| 1.4.2 A | Audio control | N | No audio playback |
| 1.4.3 AA | Text contrast | R | tokens checks key pairs and axe covers both themes. Inspect hover states and custom themes |
| 1.4.4 AA | Text resizing | R | zoom tests 400%. access-review checks overflow and clipping on 22 pages at 200% text. Inspect overlaps manually |
| 1.4.5 AA | Images of text | E | HTML and SVG text for content. Separate brand mark |
| 1.4.10 AA | Reflow | E | zoom covers 1280 × 1024 at 400%. lab and access cover 320px. Tables scroll internally |
| 1.4.11 AA | Non-text contrast | R | access checks forced-color focus. Measure borders, charts and interactive states |
| 1.4.12 AA | Text spacing | R | access increases spacing in three languages. access-review checks clipping and overflow on 22 pages. Inspect overlaps |
| 1.4.13 AA | Hover and focus content | R | forms checks Escape in select lists. Review custom controls on focus changes |
| 2.1.1 A | Keyboard | E | core, forms, grid, shell and access include keyboard-only scenarios |
| 2.1.2 A | Keyboard traps | E | core and shell check Escape, Tab cycling and focus restoration |
| 2.1.4 A | Character shortcuts | E | Search uses Ctrl or Meta with K. Grid shortcuts apply within cells |
| 2.2.1 A | Timing | N | No deadlines or session expiry |
| 2.2.2 A | Pause and stop | N | No carousels, tickers or recurring automatic updates |
| 2.3.1 A | Flashing | E | No flashing or looping animations |
| 2.4.1 A | Bypass blocks | E | shell checks Lab and standalone skip links |
| 2.4.2 A | Page titles | E | App.vue updates the title by route and language |
| 2.4.3 A | Focus order | R | access, shell and core check Tab, Shift+Tab and restoration. Review role changes with an open drawer |
| 2.4.4 A | Link purpose | E | core checks external descriptions. business uses names and invoice IDs |
| 2.4.5 AA | Navigation options | E | Lab menu and search |
| 2.4.6 AA | Headings and labels | E | lab, access and forms check h1 and field labels |
| 2.4.7 AA | Visible focus | R | access checks outlines. Inspect every control state visually |
| 2.4.11 AA | Focus obscuration | R | access checks button centers and grid checks the final cell. Inspect headers and floating notifications at zoom |
| 2.5.1 A | Pointer gestures | E | No required multipoint or path gestures |
| 2.5.2 A | Pointer cancellation | E | Clicks activate actions. Select prevents blur on mousedown and selects on click |
| 2.5.3 A | Label in name | E | lab runs axe. Language button names include visible codes |
| 2.5.4 A | Motion activation | N | No sensors |
| 2.5.7 AA | Dragging | N | No mandatory dragging |
| 2.5.8 AA | Target size | R | axe wcag22aa covers default states. Inspect popup and compact target spacing |
| 3.1.1 A | Page language | E | access and lab check html lang after changes and reloads |
| 3.1.2 AA | Language of parts | R | TtLocale and language options set lang. Listen for voice changes |
| 3.2.1 A | Focus changes | E | Links and buttons initiate navigation. Tab alone keeps the current page |
| 3.2.2 A | Input changes | E | forms and analytics update in place |
| 3.2.3 AA | Consistent navigation | E | Shared page list on desktop and mobile |
| 3.2.4 AA | Consistent identification | E | Shared buttons, status styles and close actions |
| 3.2.6 A | Consistent help | N | No repeated contact or support mechanism |
| 3.3.1 A | Error identification | E | forms and access check aria-invalid and written errors |
| 3.3.2 A | Input instructions | E | Persistent labels and currency units |
| 3.3.3 AA | Error suggestions | E | Duplicate email and currency errors suggest corrections |
| 3.3.4 AA | Transaction safeguards | N | No real transactions. business still checks review and cancellation |
| 3.3.7 A | Redundant entry | E | business preserves prior steps and forms retains valid fields |
| 3.3.8 AA | Accessible authentication | N | No Lab sign-in |
| 4.1.2 A | Name, role and value | R | Field and grid accessibility tree checks. [NVDA covered two RC flows](assistive.md). VoiceOver remains pending |
| 4.1.3 AA | Status messages | R | core checks a single DOM update. [NVDA reported Validated once](assistive.md). Review VoiceOver and other announcements |
