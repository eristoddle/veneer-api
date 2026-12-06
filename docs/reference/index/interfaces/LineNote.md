# Interface: LineNote

Defined in: [index.ts:4875](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L4875)

A faint note at the right edge of the page, beside one line (API 0.87.0, AD-4): a syllable count,
a rhyme letter. `at` is an offset anywhere in the line. It is drawn by the editor, never
clickable, never selected or copied.

## Properties

### at

> **at**: `number`

Defined in: [index.ts:4876](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L4876)

***

### text

> **text**: `string`

Defined in: [index.ts:4878](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L4878)

At most 16 characters on one line (cut and cleaned like `cleanStatus`).

***

### tone?

> `optional` **tone?**: `"accent"` \| `"flag"` \| `"muted"`

Defined in: [index.ts:4879](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L4879)
