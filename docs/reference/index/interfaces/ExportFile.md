# Interface: ExportFile

Defined in: index.ts:7576

A file for the writer to save with `api.export.saveAs` (Story 9.8).

## Properties

### suggestedName

> **suggestedName**: `string`

Defined in: index.ts:7578

The name offered in the dialog, e.g. `My Book.epub`.

***

### data

> **data**: `Uint8Array`

Defined in: index.ts:7580

The file's bytes, up to `MAX_NET_BYTES`.

***

### filters?

> `optional` **filters?**: `object`[]

Defined in: index.ts:7582

File types the dialog offers, e.g. `[{ name: 'EPUB', extensions: ['epub'] }]`.

#### name

> **name**: `string`

#### extensions

> **extensions**: `string`[]
