# Interface: LineNote

Defined in: [index.ts:4886](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L4886)

A faint note at the right edge of the page, beside one line (API 0.87.0, AD-4): a syllable count,
a rhyme letter. `at` is an offset anywhere in the line. It is drawn by the editor, never
clickable, never selected or copied.

## Properties

### at

> **at**: `number`

Defined in: [index.ts:4887](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L4887)

***

### text

> **text**: `string`

Defined in: [index.ts:4889](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L4889)

At most 16 characters on one line (cut and cleaned like `cleanStatus`).

***

### tone?

> `optional` **tone?**: `"accent"` \| `"flag"` \| `"muted"`

Defined in: [index.ts:4890](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L4890)
