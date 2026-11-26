# Interface: ReadSection

Defined in: [index.ts:2879](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L2879)

One section of a `ReadView`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2881](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L2881)

Unique within the view; it reaches `surfaces.onOpen` when the writer opens the section.

***

### title?

> `optional` **title?**: `string`

Defined in: [index.ts:2883](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L2883)

A quiet heading above the section; clicking it opens the section.

***

### markdown

> **markdown**: `string`

Defined in: [index.ts:2885](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L2885)

The section's text as markdown, drawn with the page's reading type.
