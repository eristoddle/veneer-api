# Interface: ReadSection

Defined in: [index.ts:3176](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L3176)

One section of a `ReadView`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3178](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L3178)

Unique within the view; it reaches `surfaces.onOpen` when the writer opens the section.

***

### title?

> `optional` **title?**: `string`

Defined in: [index.ts:3180](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L3180)

A quiet heading above the section; clicking it opens the section.

***

### markdown

> **markdown**: `string`

Defined in: [index.ts:3182](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L3182)

The section's text as markdown, drawn with the page's reading type.
