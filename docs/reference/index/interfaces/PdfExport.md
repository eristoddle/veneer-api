# Interface: PdfExport

Defined in: [index.ts:7543](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7543)

A PDF for the writer to save with `api.export.exportPdf` (Story 53.8).

## Properties

### html

> **html**: `string`

Defined in: [index.ts:7545](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7545)

The page's body markup. Scripts, frames, forms, and anything that reaches the network are dropped.

***

### css?

> `optional` **css?**: `string`

Defined in: [index.ts:7547](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7547)

Style rules for it; `@page` is set by `pageSize` (margins are 0, so lay the paper out yourself).

***

### pageSize

> **pageSize**: `"letter"` \| `"a4"`

Defined in: [index.ts:7549](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7549)

The paper: US Letter or A4.

***

### suggestedName

> **suggestedName**: `string`

Defined in: [index.ts:7551](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7551)

The name offered in the dialog, e.g. `My Script.pdf`.

***

### fonts?

> `optional` **fonts?**: [`PdfFont`](PdfFont.md)[]

Defined in: [index.ts:7553](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7553)

Fonts from the plugin's package; no other font file loads.
