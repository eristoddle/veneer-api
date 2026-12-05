# Interface: SourceEntry

Defined in: [index.ts:6931](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6931)

One entry of `api.sources.list`.

## Properties

### name

> **name**: `string`

Defined in: [index.ts:6932](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6932)

***

### path

> **path**: `string`

Defined in: [index.ts:6934](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6934)

Relative to the granted folder, with `/` separators; pass it to `read` or `list`.

***

### kind

> **kind**: `"file"` \| `"folder"`

Defined in: [index.ts:6935](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6935)

***

### modified?

> `optional` **modified?**: `number`

Defined in: [index.ts:6937](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6937)

When the file or folder last changed, in milliseconds since the epoch. Added in 0.88.0.

***

### size?

> `optional` **size?**: `number`

Defined in: [index.ts:6939](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6939)

A file's size in bytes (folders have none). Added in 0.88.0.
