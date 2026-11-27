# Interface: CompletionOption

Defined in: index.ts:4796

One row of the completion popup: what it shows and what it writes.

## Properties

### label

> **label**: `string`

Defined in: index.ts:4798

The row's text; written when `insert` is not given.

***

### detail?

> `optional` **detail?**: `string`

Defined in: index.ts:4800

A short muted note after the label, such as where a name comes from.

***

### insert?

> `optional` **insert?**: `string`

Defined in: index.ts:4802

What replaces the typed text; the label when absent.
