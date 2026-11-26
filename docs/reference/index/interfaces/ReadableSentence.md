# Interface: ReadableSentence

Defined in: [index.ts:4186](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L4186)

One sentence of the open document as a listener would hear it (Epic 66, Story 66.2): `from` and
`to` are character offsets into the text `getText` returns, covering the sentence as written
(markup and all); `text` is what is spoken, with emphasis marks, link addresses, footnote
markers, comments, and code left out. `pause` says what follows it: `'sentence'` (a short beat),
`'paragraph'` (a paragraph or list item ends) or `'heading'` (a heading ends).

## Properties

### from

> **from**: `number`

Defined in: [index.ts:4187](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L4187)

***

### to

> **to**: `number`

Defined in: [index.ts:4188](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L4188)

***

### text

> **text**: `string`

Defined in: [index.ts:4189](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L4189)

***

### pause

> **pause**: `"sentence"` \| `"paragraph"` \| `"heading"`

Defined in: [index.ts:4190](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L4190)
