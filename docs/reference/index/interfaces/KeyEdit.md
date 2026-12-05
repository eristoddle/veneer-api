# Interface: KeyEdit

Defined in: [index.ts:4873](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4873)

What a key handler returns to take a key (Story 53.4, API 0.69.0, AD-8): the edit as data. The
kernel applies `changes` (offsets into `getText`, sorted, not overlapping) as one editor
transaction and puts the caret at `caret` (an offset in the text after the changes). Returning
`null` leaves the key to its normal job.

## Properties

### changes

> **changes**: [`TextChange`](TextChange.md)[]

Defined in: [index.ts:4874](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4874)

***

### caret?

> `optional` **caret?**: `number`

Defined in: [index.ts:4875](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4875)
