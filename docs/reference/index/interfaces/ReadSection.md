# Interface: ReadSection

Defined in: [index.ts:2995](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L2995)

One section of a `ReadView`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2997](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L2997)

Unique within the view; it reaches `surfaces.onOpen` when the writer opens the section.

***

### title?

> `optional` **title?**: `string`

Defined in: [index.ts:2999](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L2999)

A quiet heading above the section; clicking it opens the section.

***

### markdown

> **markdown**: `string`

Defined in: [index.ts:3001](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L3001)

The section's text as markdown, drawn with the page's reading type.
