# Interface: PdfExport

Defined in: [index.ts:8135](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L8135)

A PDF for the writer to save with `api.export.exportPdf` (Story 53.8).

## Properties

### html

> **html**: `string`

Defined in: [index.ts:8137](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L8137)

The page's body markup. Scripts, frames, forms, and anything that reaches the network are dropped.

***

### css?

> `optional` **css?**: `string`

Defined in: [index.ts:8139](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L8139)

Style rules for it; `@page` is set by `pageSize` (margins are 0, so lay the paper out yourself).

***

### pageSize

> **pageSize**: `"letter"` \| `"a4"`

Defined in: [index.ts:8141](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L8141)

The paper: US Letter or A4.

***

### suggestedName

> **suggestedName**: `string`

Defined in: [index.ts:8143](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L8143)

The name offered in the dialog, e.g. `My Script.pdf`.

***

### fonts?

> `optional` **fonts?**: [`PdfFont`](PdfFont.md)[]

Defined in: [index.ts:8145](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L8145)

Fonts from the plugin's package; no other font file loads.
