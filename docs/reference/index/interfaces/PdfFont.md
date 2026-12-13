# Interface: PdfFont

Defined in: [index.ts:8183](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L8183)

A font file inside the calling plugin's own folder, loaded for a PDF under `family`.

## Properties

### family

> **family**: `string`

Defined in: [index.ts:8185](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L8185)

The CSS family name the request's CSS uses.

***

### path

> **path**: `string`

Defined in: [index.ts:8187](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L8187)

A `.woff2`, `.woff`, `.ttf`, or `.otf` path inside the plugin's package, e.g. `fonts/mono.woff2`.

***

### weight?

> `optional` **weight?**: `string` \| `number`

Defined in: [index.ts:8188](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L8188)

***

### style?

> `optional` **style?**: `"normal"` \| `"italic"`

Defined in: [index.ts:8189](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L8189)
