# Interface: ReportEntry

Defined in: [index.ts:7530](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7530)

A saved report without its `data`, as `list` returns it.

## Extended by

- [`SavedReport`](SavedReport.md)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [index.ts:7532](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7532)

Sortable and unique: a UTC timestamp and a short random suffix.

***

### createdAt

> `readonly` **createdAt**: `string`

Defined in: [index.ts:7534](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7534)

When it was saved, ISO 8601 UTC.

***

### docPath

> `readonly` **docPath**: `string`

Defined in: [index.ts:7536](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7536)

The project-relative path of the document it is about (it follows a rename).

***

### title

> `readonly` **title**: `string`

Defined in: [index.ts:7537](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7537)

***

### summary?

> `readonly` `optional` **summary?**: `string`

Defined in: [index.ts:7538](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7538)

***

### docHash?

> `readonly` `optional` **docHash?**: `string`

Defined in: [index.ts:7539](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7539)

***

### bytes

> `readonly` **bytes**: `number`

Defined in: [index.ts:7541](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L7541)

The size of the saved file in bytes.
