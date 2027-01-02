# Interface: SourceEntry

Defined in: [index.ts:7495](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L7495)

One entry of `api.sources.list`.

## Properties

### name

> **name**: `string`

Defined in: [index.ts:7496](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L7496)

***

### path

> **path**: `string`

Defined in: [index.ts:7498](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L7498)

Relative to the granted folder, with `/` separators; pass it to `read` or `list`.

***

### kind

> **kind**: `"file"` \| `"folder"`

Defined in: [index.ts:7499](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L7499)

***

### modified?

> `optional` **modified?**: `number`

Defined in: [index.ts:7501](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L7501)

When the file or folder last changed, in milliseconds since the epoch. Added in 0.88.0.

***

### size?

> `optional` **size?**: `number`

Defined in: [index.ts:7503](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L7503)

A file's size in bytes (folders have none). Added in 0.88.0.
