# Interface: CompletionOption

Defined in: [index.ts:5067](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L5067)

One row of the completion popup: what it shows and what it writes.

## Properties

### label

> **label**: `string`

Defined in: [index.ts:5069](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L5069)

The row's text; written when `insert` is not given.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:5071](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L5071)

A short muted note after the label, such as where a name comes from.

***

### insert?

> `optional` **insert?**: `string`

Defined in: [index.ts:5073](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L5073)

What replaces the typed text; the label when absent.
