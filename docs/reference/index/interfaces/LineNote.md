# Interface: LineNote

Defined in: [index.ts:4715](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L4715)

A faint note at the right edge of the page, beside one line (API 0.87.0, AD-4): a syllable count,
a rhyme letter. `at` is an offset anywhere in the line. It is drawn by the editor, never
clickable, never selected or copied.

## Properties

### at

> **at**: `number`

Defined in: [index.ts:4716](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L4716)

***

### text

> **text**: `string`

Defined in: [index.ts:4718](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L4718)

At most 16 characters on one line (cut and cleaned like `cleanStatus`).

***

### tone?

> `optional` **tone?**: `"accent"` \| `"flag"` \| `"muted"`

Defined in: [index.ts:4719](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L4719)
