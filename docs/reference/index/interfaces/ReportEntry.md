# Interface: ReportEntry

Defined in: [index.ts:7981](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7981)

A saved report without its `data`, as `list` returns it.

## Extended by

- [`SavedReport`](SavedReport.md)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [index.ts:7983](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7983)

Sortable and unique: a UTC timestamp and a short random suffix.

***

### createdAt

> `readonly` **createdAt**: `string`

Defined in: [index.ts:7985](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7985)

When it was saved, ISO 8601 UTC.

***

### docPath

> `readonly` **docPath**: `string`

Defined in: [index.ts:7987](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7987)

The project-relative path of the document it is about (it follows a rename).

***

### title

> `readonly` **title**: `string`

Defined in: [index.ts:7988](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7988)

***

### summary?

> `readonly` `optional` **summary?**: `string`

Defined in: [index.ts:7989](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7989)

***

### docHash?

> `readonly` `optional` **docHash?**: `string`

Defined in: [index.ts:7990](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7990)

***

### bytes

> `readonly` **bytes**: `number`

Defined in: [index.ts:7992](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L7992)

The size of the saved file in bytes.
