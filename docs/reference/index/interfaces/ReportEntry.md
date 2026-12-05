# Interface: ReportEntry

Defined in: [index.ts:7333](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7333)

A saved report without its `data`, as `list` returns it.

## Extended by

- [`SavedReport`](SavedReport.md)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [index.ts:7335](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7335)

Sortable and unique: a UTC timestamp and a short random suffix.

***

### createdAt

> `readonly` **createdAt**: `string`

Defined in: [index.ts:7337](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7337)

When it was saved, ISO 8601 UTC.

***

### docPath

> `readonly` **docPath**: `string`

Defined in: [index.ts:7339](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7339)

The project-relative path of the document it is about (it follows a rename).

***

### title

> `readonly` **title**: `string`

Defined in: [index.ts:7340](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7340)

***

### summary?

> `readonly` `optional` **summary?**: `string`

Defined in: [index.ts:7341](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7341)

***

### docHash?

> `readonly` `optional` **docHash?**: `string`

Defined in: [index.ts:7342](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7342)

***

### bytes

> `readonly` **bytes**: `number`

Defined in: [index.ts:7344](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L7344)

The size of the saved file in bytes.
