# Interface: PdfExport

Defined in: [index.ts:7329](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L7329)

A PDF for the writer to save with `api.export.exportPdf` (Story 53.8).

## Properties

### html

> **html**: `string`

Defined in: [index.ts:7331](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L7331)

The page's body markup. Scripts, frames, forms, and anything that reaches the network are dropped.

***

### css?

> `optional` **css?**: `string`

Defined in: [index.ts:7333](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L7333)

Style rules for it; `@page` is set by `pageSize` (margins are 0, so lay the paper out yourself).

***

### pageSize

> **pageSize**: `"letter"` \| `"a4"`

Defined in: [index.ts:7335](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L7335)

The paper: US Letter or A4.

***

### suggestedName

> **suggestedName**: `string`

Defined in: [index.ts:7337](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L7337)

The name offered in the dialog, e.g. `My Script.pdf`.

***

### fonts?

> `optional` **fonts?**: [`PdfFont`](PdfFont.md)[]

Defined in: [index.ts:7339](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L7339)

Fonts from the plugin's package; no other font file loads.
