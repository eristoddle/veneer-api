# Interface: PdfExport

Defined in: [index.ts:8630](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L8630)

A PDF for the writer to save with `api.export.exportPdf` (Story 53.8).

## Properties

### html

> **html**: `string`

Defined in: [index.ts:8632](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L8632)

The page's body markup. Scripts, frames, forms, and anything that reaches the network are dropped.

***

### css?

> `optional` **css?**: `string`

Defined in: [index.ts:8634](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L8634)

Style rules for it; `@page` is set by `pageSize` (margins are 0, so lay the paper out yourself).

***

### pageSize

> **pageSize**: `"letter"` \| `"a4"`

Defined in: [index.ts:8636](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L8636)

The paper: US Letter or A4.

***

### suggestedName

> **suggestedName**: `string`

Defined in: [index.ts:8638](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L8638)

The name offered in the dialog, e.g. `My Script.pdf`.

***

### fonts?

> `optional` **fonts?**: [`PdfFont`](PdfFont.md)[]

Defined in: [index.ts:8640](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L8640)

Fonts from the plugin's package; no other font file loads.
