# Interface: ExportApi

Defined in: [index.ts:8105](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L8105)

Saving a file the plugin produced, such as an exported EPUB (Story 9.8, AD-6). The writer
chooses where in a save dialog, and main writes the bytes: a plugin never names a path.

## Methods

### saveAs()

> **saveAs**(`file`): `Promise`\<\{ `saved`: `boolean`; `name?`: `string`; \}\>

Defined in: [index.ts:8121](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L8121)

Opens the save dialog and writes the file where the writer chooses. Resolves `{ saved: false }`
when the writer cancels. Rejects `export/too-large` or `export/write-failed`.

#### Parameters

##### file

[`ExportFile`](ExportFile.md)

#### Returns

`Promise`\<\{ `saved`: `boolean`; `name?`: `string`; \}\>

#### Example

```ts
const epubBytes = new Uint8Array([0x50, 0x4b])
const result = await api.export.saveAs({
  suggestedName: 'My Book.epub',
  data: epubBytes,
  filters: [{ name: 'EPUB', extensions: ['epub'] }]
})
if (result.saved) console.log(`Saved ${result.name}`)
```

***

### exportPdf()

> **exportPdf**(`request`): `Promise`\<\{ `saved`: `boolean`; `name?`: `string`; \}\>

Defined in: [index.ts:8140](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L8140)

Draws a PDF from HTML and CSS the plugin built and saves it where the writer chooses (Story
53.8, AD-6). Main renders the page in a hidden window with scripts off and no network, so
only the markup, the CSS, and the fonts the request names can draw; the writer picks the
place in a save dialog and the plugin never learns a path. Resolves `{ saved: false }` when
the writer cancels. Rejects `export/too-large`, `export/write-failed`, or `export/bad-pdf`.

#### Parameters

##### request

[`PdfExport`](PdfExport.md)

#### Returns

`Promise`\<\{ `saved`: `boolean`; `name?`: `string`; \}\>

#### Example

```ts
const result = await api.export.exportPdf({
  html: '<div class="page"><p>FADE IN:</p></div>',
  css: '.page { font-family: "Courier Prime", Courier, monospace; font-size: 12pt }',
  pageSize: 'letter',
  suggestedName: 'My Script.pdf'
})
if (result.saved) console.log(`Saved ${result.name}`)
```
