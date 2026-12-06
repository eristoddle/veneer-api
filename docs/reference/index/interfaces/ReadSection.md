# Interface: ReadSection

Defined in: [index.ts:2995](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2995)

One section of a `ReadView`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2997](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2997)

Unique within the view; it reaches `surfaces.onOpen` when the writer opens the section.

***

### title?

> `optional` **title?**: `string`

Defined in: [index.ts:2999](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L2999)

A quiet heading above the section; clicking it opens the section.

***

### markdown

> **markdown**: `string`

Defined in: [index.ts:3001](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L3001)

The section's text as markdown, drawn with the page's reading type.
