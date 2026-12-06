# Interface: SourceStat

Defined in: [index.ts:7031](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7031)

What `api.sources.stat` tells about one file or folder (0.88.0).

## Properties

### kind

> **kind**: `"file"` \| `"folder"`

Defined in: [index.ts:7032](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7032)

***

### size

> **size**: `number`

Defined in: [index.ts:7034](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7034)

Size in bytes; 0 for a folder.

***

### modified

> **modified**: `number`

Defined in: [index.ts:7036](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L7036)

When it last changed, in milliseconds since the epoch.
