# Interface: SourceStat

Defined in: index.ts:6791

What `api.sources.stat` tells about one file or folder (0.88.0).

## Properties

### kind

> **kind**: `"file"` \| `"folder"`

Defined in: index.ts:6792

***

### size

> **size**: `number`

Defined in: index.ts:6794

Size in bytes; 0 for a folder.

***

### modified

> **modified**: `number`

Defined in: index.ts:6796

When it last changed, in milliseconds since the epoch.
