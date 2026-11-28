# Interface: ReadableSentence

Defined in: [index.ts:4300](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L4300)

One sentence of the open document as a listener would hear it (Epic 66, Story 66.2): `from` and
`to` are character offsets into the text `getText` returns, covering the sentence as written
(markup and all); `text` is what is spoken, with emphasis marks, link addresses, footnote
markers, comments, and code left out. `pause` says what follows it: `'sentence'` (a short beat),
`'paragraph'` (a paragraph or list item ends) or `'heading'` (a heading ends).

## Properties

### from

> **from**: `number`

Defined in: [index.ts:4301](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L4301)

***

### to

> **to**: `number`

Defined in: [index.ts:4302](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L4302)

***

### text

> **text**: `string`

Defined in: [index.ts:4303](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L4303)

***

### pause

> **pause**: `"sentence"` \| `"paragraph"` \| `"heading"`

Defined in: [index.ts:4304](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L4304)
