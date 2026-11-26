# Interface: CompletionOption

Defined in: [index.ts:4703](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L4703)

One row of the completion popup: what it shows and what it writes.

## Properties

### label

> **label**: `string`

Defined in: [index.ts:4705](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L4705)

The row's text; written when `insert` is not given.

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:4707](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L4707)

A short muted note after the label, such as where a name comes from.

***

### insert?

> `optional` **insert?**: `string`

Defined in: [index.ts:4709](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L4709)

What replaces the typed text; the label when absent.
