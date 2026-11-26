# Interface: KeyEdit

Defined in: [index.ts:4774](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L4774)

What a key handler returns to take a key (Story 53.4, API 0.69.0, AD-8): the edit as data. The
kernel applies `changes` (offsets into `getText`, sorted, not overlapping) as one editor
transaction and puts the caret at `caret` (an offset in the text after the changes). Returning
`null` leaves the key to its normal job.

## Properties

### changes

> **changes**: [`TextChange`](TextChange.md)[]

Defined in: [index.ts:4775](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L4775)

***

### caret?

> `optional` **caret?**: `number`

Defined in: [index.ts:4776](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L4776)
