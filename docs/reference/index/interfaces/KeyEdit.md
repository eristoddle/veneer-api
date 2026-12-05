# Interface: KeyEdit

Defined in: [index.ts:4837](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4837)

What a key handler returns to take a key (Story 53.4, API 0.69.0, AD-8): the edit as data. The
kernel applies `changes` (offsets into `getText`, sorted, not overlapping) as one editor
transaction and puts the caret at `caret` (an offset in the text after the changes). Returning
`null` leaves the key to its normal job.

## Properties

### changes

> **changes**: [`TextChange`](TextChange.md)[]

Defined in: [index.ts:4838](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4838)

***

### caret?

> `optional` **caret?**: `number`

Defined in: [index.ts:4839](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L4839)
