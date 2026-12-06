# Interface: PdfExport

Defined in: [index.ts:8041](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L8041)

A PDF for the writer to save with `api.export.exportPdf` (Story 53.8).

## Properties

### html

> **html**: `string`

Defined in: [index.ts:8043](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L8043)

The page's body markup. Scripts, frames, forms, and anything that reaches the network are dropped.

***

### css?

> `optional` **css?**: `string`

Defined in: [index.ts:8045](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L8045)

Style rules for it; `@page` is set by `pageSize` (margins are 0, so lay the paper out yourself).

***

### pageSize

> **pageSize**: `"letter"` \| `"a4"`

Defined in: [index.ts:8047](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L8047)

The paper: US Letter or A4.

***

### suggestedName

> **suggestedName**: `string`

Defined in: [index.ts:8049](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L8049)

The name offered in the dialog, e.g. `My Script.pdf`.

***

### fonts?

> `optional` **fonts?**: [`PdfFont`](PdfFont.md)[]

Defined in: [index.ts:8051](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L8051)

Fonts from the plugin's package; no other font file loads.
