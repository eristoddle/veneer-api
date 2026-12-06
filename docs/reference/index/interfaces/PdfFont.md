# Interface: PdfFont

Defined in: [index.ts:8031](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L8031)

A font file inside the calling plugin's own folder, loaded for a PDF under `family`.

## Properties

### family

> **family**: `string`

Defined in: [index.ts:8033](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L8033)

The CSS family name the request's CSS uses.

***

### path

> **path**: `string`

Defined in: [index.ts:8035](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L8035)

A `.woff2`, `.woff`, `.ttf`, or `.otf` path inside the plugin's package, e.g. `fonts/mono.woff2`.

***

### weight?

> `optional` **weight?**: `string` \| `number`

Defined in: [index.ts:8036](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L8036)

***

### style?

> `optional` **style?**: `"normal"` \| `"italic"`

Defined in: [index.ts:8037](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L8037)
