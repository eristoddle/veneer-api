# Interface: ReadableSentence

Defined in: [index.ts:4178](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L4178)

One sentence of the open document as a listener would hear it (Epic 66, Story 66.2): `from` and
`to` are character offsets into the text `getText` returns, covering the sentence as written
(markup and all); `text` is what is spoken, with emphasis marks, link addresses, footnote
markers, comments, and code left out. `pause` says what follows it: `'sentence'` (a short beat),
`'paragraph'` (a paragraph or list item ends) or `'heading'` (a heading ends).

## Properties

### from

> **from**: `number`

Defined in: [index.ts:4179](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L4179)

***

### to

> **to**: `number`

Defined in: [index.ts:4180](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L4180)

***

### text

> **text**: `string`

Defined in: [index.ts:4181](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L4181)

***

### pause

> **pause**: `"sentence"` \| `"paragraph"` \| `"heading"`

Defined in: [index.ts:4182](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L4182)
