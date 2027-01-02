# TubaTek brand asset provenance

## 1.1.0

The founder selected Ocean & Gold as the default. The Lab reuses the original T paths, with an Ocean Blue to Deep Ocean gradient and a Golden Sun segment. The layered artwork uses the same palette. The original Indigo palette remains available in the picker.

## Assets since 0.4.0

- An AI assistant created the [SVG logo](../apps/lab/public/mark.svg) for TubaTek in DS-01. Three shapes form a T with a gradient from #8771FF to #4831D3. The [layer illustration](../apps/lab/public/layers.svg) shares its geometry. The founder approved the mark and color at the start of DS-02.
- Commit 281b8e4 introduced the [palette](../packages/tokens/foundations.json). The action role uses indigo-600 (#5B43E0) in light mode and indigo-300 (#A9A0FF) in dark mode. Indigo denotes the color scale. DS-04 retained these values.
- The [45 icons](../packages/icons/symbols.ts) use original SVG paths on a 24-unit grid. The [catalog](../packages/icons/Icon.vue) features 20. The rest support the Lab. Familiar actions use conventional symbols without imported image packs.
- system-ui and ui-monospace resolve through the operating system. Rendering varies by device. Builds include no font files.
- DS-04 removed Inter and Lucide. Earlier references remain in Git history. Vue and development tools retain their third-party licenses.

![TubaTek icons](icons.png)

## Reviewing changes

Commit asset sources and describe how they were created. Exclude other organizations’ marks, private palettes, screenshots and design libraries. Record founder approval for logo or primary color changes. Compare with `git diff 281b8e4 -- apps/lab/public/mark.svg packages/tokens/foundations.json`.

This record documents creation and source review. Similar trademarks and market exclusivity remain unverified.
