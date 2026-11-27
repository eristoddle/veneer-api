# Interface: ReadSection

Defined in: index.ts:2879

One section of a `ReadView`.

## Properties

### id

> **id**: `string`

Defined in: index.ts:2881

Unique within the view; it reaches `surfaces.onOpen` when the writer opens the section.

***

### title?

> `optional` **title?**: `string`

Defined in: index.ts:2883

A quiet heading above the section; clicking it opens the section.

***

### markdown

> **markdown**: `string`

Defined in: index.ts:2885

The section's text as markdown, drawn with the page's reading type.
