# Interface: LineNote

Defined in: [index.ts:4755](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4755)

A faint note at the right edge of the page, beside one line (API 0.87.0, AD-4): a syllable count,
a rhyme letter. `at` is an offset anywhere in the line. It is drawn by the editor, never
clickable, never selected or copied.

## Properties

### at

> **at**: `number`

Defined in: [index.ts:4756](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4756)

***

### text

> **text**: `string`

Defined in: [index.ts:4758](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4758)

At most 16 characters on one line (cut and cleaned like `cleanStatus`).

***

### tone?

> `optional` **tone?**: `"accent"` \| `"flag"` \| `"muted"`

Defined in: [index.ts:4759](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4759)
