# Interface: PdfFont

Defined in: [index.ts:8018](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L8018)

A font file inside the calling plugin's own folder, loaded for a PDF under `family`.

## Properties

### family

> **family**: `string`

Defined in: [index.ts:8020](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L8020)

The CSS family name the request's CSS uses.

***

### path

> **path**: `string`

Defined in: [index.ts:8022](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L8022)

A `.woff2`, `.woff`, `.ttf`, or `.otf` path inside the plugin's package, e.g. `fonts/mono.woff2`.

***

### weight?

> `optional` **weight?**: `string` \| `number`

Defined in: [index.ts:8023](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L8023)

***

### style?

> `optional` **style?**: `"normal"` \| `"italic"`

Defined in: [index.ts:8024](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L8024)
