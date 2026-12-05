# Interface: PdfFont

Defined in: [index.ts:7972](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L7972)

A font file inside the calling plugin's own folder, loaded for a PDF under `family`.

## Properties

### family

> **family**: `string`

Defined in: [index.ts:7974](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L7974)

The CSS family name the request's CSS uses.

***

### path

> **path**: `string`

Defined in: [index.ts:7976](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L7976)

A `.woff2`, `.woff`, `.ttf`, or `.otf` path inside the plugin's package, e.g. `fonts/mono.woff2`.

***

### weight?

> `optional` **weight?**: `string` \| `number`

Defined in: [index.ts:7977](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L7977)

***

### style?

> `optional` **style?**: `"normal"` \| `"italic"`

Defined in: [index.ts:7978](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L7978)
