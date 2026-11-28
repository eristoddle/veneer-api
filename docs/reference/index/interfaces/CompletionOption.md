# Interface: CompletionOption

Defined in: [index.ts:4812](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L4812)

One row of the completion popup: what it shows and what it writes.

## Properties

### label

> **label**: `string`

Defined in: [index.ts:4814](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L4814)

The row's text; written when `insert` is not given.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:4816](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L4816)

A short muted note after the label, such as where a name comes from.

***

### insert?

> `optional` **insert?**: `string`

Defined in: [index.ts:4818](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L4818)

What replaces the typed text; the label when absent.
