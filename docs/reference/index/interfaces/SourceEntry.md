# Interface: SourceEntry

Defined in: [index.ts:7048](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L7048)

One entry of `api.sources.list`.

## Properties

### name

> **name**: `string`

Defined in: [index.ts:7049](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L7049)

***

### path

> **path**: `string`

Defined in: [index.ts:7051](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L7051)

Relative to the granted folder, with `/` separators; pass it to `read` or `list`.

***

### kind

> **kind**: `"file"` \| `"folder"`

Defined in: [index.ts:7052](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L7052)

***

### modified?

> `optional` **modified?**: `number`

Defined in: [index.ts:7054](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L7054)

When the file or folder last changed, in milliseconds since the epoch. Added in 0.88.0.

***

### size?

> `optional` **size?**: `number`

Defined in: [index.ts:7056](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L7056)

A file's size in bytes (folders have none). Added in 0.88.0.
