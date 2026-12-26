# Interface: LineNote

Defined in: [index.ts:5281](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L5281)

A faint note at the right edge of the page, beside one line (API 0.87.0, AD-4): a syllable count,
a rhyme letter. `at` is an offset anywhere in the line. It is drawn by the editor, never
clickable, never selected or copied.

## Properties

### at

> **at**: `number`

Defined in: [index.ts:5282](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L5282)

***

### text

> **text**: `string`

Defined in: [index.ts:5284](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L5284)

At most 16 characters on one line (cut and cleaned like `cleanStatus`).

***

### tone?

> `optional` **tone?**: `"accent"` \| `"flag"` \| `"muted"`

Defined in: [index.ts:5285](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L5285)
