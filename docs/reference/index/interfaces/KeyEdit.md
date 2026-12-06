# Interface: KeyEdit

Defined in: [index.ts:4934](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L4934)

What a key handler returns to take a key (Story 53.4, API 0.69.0, AD-8): the edit as data. The
kernel applies `changes` (offsets into `getText`, sorted, not overlapping) as one editor
transaction and puts the caret at `caret` (an offset in the text after the changes). Returning
`null` leaves the key to its normal job.

## Properties

### changes

> **changes**: [`TextChange`](TextChange.md)[]

Defined in: [index.ts:4935](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L4935)

***

### caret?

> `optional` **caret?**: `number`

Defined in: [index.ts:4936](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L4936)
