# Interface: CompletionOption

Defined in: [index.ts:5003](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L5003)

One row of the completion popup: what it shows and what it writes.

## Properties

### label

> **label**: `string`

Defined in: [index.ts:5005](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L5005)

The row's text; written when `insert` is not given.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:5007](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L5007)

A short muted note after the label, such as where a name comes from.

***

### insert?

> `optional` **insert?**: `string`

Defined in: [index.ts:5009](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L5009)

What replaces the typed text; the label when absent.
