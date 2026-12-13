# Interface: ReportEntry

Defined in: [index.ts:7686](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L7686)

A saved report without its `data`, as `list` returns it.

## Extended by

- [`SavedReport`](SavedReport.md)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [index.ts:7688](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L7688)

Sortable and unique: a UTC timestamp and a short random suffix.

***

### createdAt

> `readonly` **createdAt**: `string`

Defined in: [index.ts:7690](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L7690)

When it was saved, ISO 8601 UTC.

***

### docPath

> `readonly` **docPath**: `string`

Defined in: [index.ts:7692](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L7692)

The project-relative path of the document it is about (it follows a rename).

***

### title

> `readonly` **title**: `string`

Defined in: [index.ts:7693](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L7693)

***

### summary?

> `readonly` `optional` **summary?**: `string`

Defined in: [index.ts:7694](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L7694)

***

### docHash?

> `readonly` `optional` **docHash?**: `string`

Defined in: [index.ts:7695](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L7695)

***

### bytes

> `readonly` **bytes**: `number`

Defined in: [index.ts:7697](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L7697)

The size of the saved file in bytes.
