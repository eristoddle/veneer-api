# Interface: SourceStat

Defined in: [index.ts:7159](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7159)

What `api.sources.stat` tells about one file or folder (0.88.0).

## Properties

### kind

> **kind**: `"file"` \| `"folder"`

Defined in: [index.ts:7160](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7160)

***

### size

> **size**: `number`

Defined in: [index.ts:7162](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7162)

Size in bytes; 0 for a folder.

***

### modified

> **modified**: `number`

Defined in: [index.ts:7164](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L7164)

When it last changed, in milliseconds since the epoch.
