# Interface: KeyEdit

Defined in: index.ts:4787

What a key handler returns to take a key (Story 53.4, API 0.69.0, AD-8): the edit as data. The
kernel applies `changes` (offsets into `getText`, sorted, not overlapping) as one editor
transaction and puts the caret at `caret` (an offset in the text after the changes). Returning
`null` leaves the key to its normal job.

## Properties

### changes

> **changes**: [`TextChange`](TextChange.md)[]

Defined in: index.ts:4788

***

### caret?

> `optional` **caret?**: `number`

Defined in: index.ts:4789
