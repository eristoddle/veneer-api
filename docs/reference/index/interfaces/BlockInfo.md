# Interface: BlockInfo

Defined in: [index.ts:2109](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L2109)

The fenced block a renderer is asked to draw. The text is never changed by a renderer.

## Properties

### language

> **language**: `string`

Defined in: [index.ts:2111](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L2111)

The info string's first word, lowercased; empty for a bare fence.

***

### text

> **text**: `string`

Defined in: [index.ts:2113](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L2113)

The code between the fences, `\n` line endings, no trailing newline.

***

### theme

> **theme**: `"light"` \| `"dark"`

Defined in: [index.ts:2115](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L2115)

Which Veneer theme is showing, so a diagram can pick its colors.
