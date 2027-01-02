# Interface: CompletionOption

Defined in: [index.ts:5350](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L5350)

One row of the completion popup: what it shows and what it writes.

## Properties

### label

> **label**: `string`

Defined in: [index.ts:5352](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L5352)

The row's text; written when `insert` is not given.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:5354](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L5354)

A short muted note after the label, such as where a name comes from.

***

### insert?

> `optional` **insert?**: `string`

Defined in: [index.ts:5356](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L5356)

What replaces the typed text; the label when absent.
