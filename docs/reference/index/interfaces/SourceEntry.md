# Interface: SourceEntry

Defined in: [index.ts:7077](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7077)

One entry of `api.sources.list`.

## Properties

### name

> **name**: `string`

Defined in: [index.ts:7078](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7078)

***

### path

> **path**: `string`

Defined in: [index.ts:7080](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7080)

Relative to the granted folder, with `/` separators; pass it to `read` or `list`.

***

### kind

> **kind**: `"file"` \| `"folder"`

Defined in: [index.ts:7081](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7081)

***

### modified?

> `optional` **modified?**: `number`

Defined in: [index.ts:7083](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7083)

When the file or folder last changed, in milliseconds since the epoch. Added in 0.88.0.

***

### size?

> `optional` **size?**: `number`

Defined in: [index.ts:7085](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7085)

A file's size in bytes (folders have none). Added in 0.88.0.
