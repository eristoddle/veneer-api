# Interface: ImageDestinationRequest

Defined in: [index.ts:5057](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L5057)

What the kernel tells a plugin that chooses where a pasted or dropped image is saved
(Story 17.2): `document` is the open document's project path, `name` the file name core would
use (a dropped file's own name, else `image-YYYYMMDD-HHMMSS.png`-style), and `siteRoot`
whether the project has a site root set (`veneer:site-root`).

## Properties

### document

> **document**: `string`

Defined in: [index.ts:5058](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L5058)

***

### name

> **name**: `string`

Defined in: [index.ts:5059](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L5059)

***

### siteRoot

> **siteRoot**: `boolean`

Defined in: [index.ts:5060](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L5060)
