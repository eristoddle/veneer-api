# Interface: ReportEntry

Defined in: [index.ts:7804](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7804)

A saved report without its `data`, as `list` returns it.

## Extended by

- [`SavedReport`](SavedReport.md)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [index.ts:7806](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7806)

Sortable and unique: a UTC timestamp and a short random suffix.

***

### createdAt

> `readonly` **createdAt**: `string`

Defined in: [index.ts:7808](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7808)

When it was saved, ISO 8601 UTC.

***

### docPath

> `readonly` **docPath**: `string`

Defined in: [index.ts:7810](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7810)

The project-relative path of the document it is about (it follows a rename).

***

### title

> `readonly` **title**: `string`

Defined in: [index.ts:7811](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7811)

***

### summary?

> `readonly` `optional` **summary?**: `string`

Defined in: [index.ts:7812](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7812)

***

### docHash?

> `readonly` `optional` **docHash?**: `string`

Defined in: [index.ts:7813](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7813)

***

### bytes

> `readonly` **bytes**: `number`

Defined in: [index.ts:7815](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L7815)

The size of the saved file in bytes.
