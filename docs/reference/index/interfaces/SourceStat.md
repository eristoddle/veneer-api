# Interface: SourceStat

Defined in: [index.ts:6821](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6821)

What `api.sources.stat` tells about one file or folder (0.88.0).

## Properties

### kind

> **kind**: `"file"` \| `"folder"`

Defined in: [index.ts:6822](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6822)

***

### size

> **size**: `number`

Defined in: [index.ts:6824](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6824)

Size in bytes; 0 for a folder.

***

### modified

> **modified**: `number`

Defined in: [index.ts:6826](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6826)

When it last changed, in milliseconds since the epoch.
