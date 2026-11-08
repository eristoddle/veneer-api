# Interface: ImageDestinationRequest

Defined in: [index.ts:3408](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L3408)

What the kernel tells a plugin that chooses where a pasted or dropped image is saved
(Story 17.2): `document` is the open document's project path, `name` the file name core would
use (a dropped file's own name, else `image-YYYYMMDD-HHMMSS.png`-style), and `siteRoot`
whether the project has a site root set (`veneer:site-root`).

## Properties

### document

> **document**: `string`

Defined in: [index.ts:3409](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L3409)

***

### name

> **name**: `string`

Defined in: [index.ts:3410](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L3410)

***

### siteRoot

> **siteRoot**: `boolean`

Defined in: [index.ts:3411](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L3411)
