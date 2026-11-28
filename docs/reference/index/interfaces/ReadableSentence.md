# Interface: ReadableSentence

Defined in: [index.ts:4294](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L4294)

One sentence of the open document as a listener would hear it (Epic 66, Story 66.2): `from` and
`to` are character offsets into the text `getText` returns, covering the sentence as written
(markup and all); `text` is what is spoken, with emphasis marks, link addresses, footnote
markers, comments, and code left out. `pause` says what follows it: `'sentence'` (a short beat),
`'paragraph'` (a paragraph or list item ends) or `'heading'` (a heading ends).

## Properties

### from

> **from**: `number`

Defined in: [index.ts:4295](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L4295)

***

### to

> **to**: `number`

Defined in: [index.ts:4296](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L4296)

***

### text

> **text**: `string`

Defined in: [index.ts:4297](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L4297)

***

### pause

> **pause**: `"sentence"` \| `"paragraph"` \| `"heading"`

Defined in: [index.ts:4298](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L4298)
