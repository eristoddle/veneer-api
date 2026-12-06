# Interface: RenderApi

Defined in: [index.ts:8076](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L8076)

Pictures drawn in main (0.82.0, AD-6). The plugin gets bytes and saves them itself with
`api.vault`, so the one-writer rule holds.

## Methods

### tableToPng()

> **tableToPng**(`markdownTable`, `options?`): `Promise`\<[`TableImage`](TableImage.md)\>

Defined in: [index.ts:8088](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L8088)

Draws one markdown table as a PNG in a plain light style, offscreen. Cell markdown is shown as
plain text. Rejects `render/bad-table` for text that is not one table.

#### Parameters

##### markdownTable

`string`

##### options?

[`TableToPngOptions`](TableToPngOptions.md)

#### Returns

`Promise`\<[`TableImage`](TableImage.md)\>

#### Example

```ts
const table = await api.render.tableToPng('| Plan | Price |\n| --- | --- |\n| Free | $0 |')
const saved = await api.vault.saveImage(table.png, 'plans-table.png')
console.log(saved.link, table.alt)
```
