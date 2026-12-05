# Interface: ReadableSentence

Defined in: [index.ts:4370](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4370)

One sentence of the open document as a listener would hear it (Epic 66, Story 66.2): `from` and
`to` are character offsets into the text `getText` returns, covering the sentence as written
(markup and all); `text` is what is spoken, with emphasis marks, link addresses, footnote
markers, comments, and code left out. `pause` says what follows it: `'sentence'` (a short beat),
`'paragraph'` (a paragraph or list item ends) or `'heading'` (a heading ends).

## Properties

### from

> **from**: `number`

Defined in: [index.ts:4371](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4371)

***

### to

> **to**: `number`

Defined in: [index.ts:4372](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4372)

***

### text

> **text**: `string`

Defined in: [index.ts:4373](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4373)

***

### pause

> **pause**: `"sentence"` \| `"paragraph"` \| `"heading"`

Defined in: [index.ts:4374](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4374)
