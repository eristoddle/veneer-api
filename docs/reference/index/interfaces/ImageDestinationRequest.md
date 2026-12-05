# Interface: ImageDestinationRequest

Defined in: [index.ts:5034](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L5034)

What the kernel tells a plugin that chooses where a pasted or dropped image is saved
(Story 17.2): `document` is the open document's project path, `name` the file name core would
use (a dropped file's own name, else `image-YYYYMMDD-HHMMSS.png`-style), and `siteRoot`
whether the project has a site root set (`veneer:site-root`).

## Properties

### document

> **document**: `string`

Defined in: [index.ts:5035](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L5035)

***

### name

> **name**: `string`

Defined in: [index.ts:5036](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L5036)

***

### siteRoot

> **siteRoot**: `boolean`

Defined in: [index.ts:5037](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L5037)
