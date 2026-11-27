# Interface: SourceEntry

Defined in: index.ts:6773

One entry of `api.sources.list`.

## Properties

### name

> **name**: `string`

Defined in: index.ts:6774

***

### path

> **path**: `string`

Defined in: index.ts:6776

Relative to the granted folder, with `/` separators; pass it to `read` or `list`.

***

### kind

> **kind**: `"file"` \| `"folder"`

Defined in: index.ts:6777

***

### modified?

> `optional` **modified?**: `number`

Defined in: index.ts:6779

When the file or folder last changed, in milliseconds since the epoch. Added in 0.88.0.

***

### size?

> `optional` **size?**: `number`

Defined in: index.ts:6781

A file's size in bytes (folders have none). Added in 0.88.0.
