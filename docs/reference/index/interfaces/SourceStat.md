# Interface: SourceStat

Defined in: [index.ts:6949](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6949)

What `api.sources.stat` tells about one file or folder (0.88.0).

## Properties

### kind

> **kind**: `"file"` \| `"folder"`

Defined in: [index.ts:6950](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6950)

***

### size

> **size**: `number`

Defined in: [index.ts:6952](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6952)

Size in bytes; 0 for a folder.

***

### modified

> **modified**: `number`

Defined in: [index.ts:6954](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6954)

When it last changed, in milliseconds since the epoch.
