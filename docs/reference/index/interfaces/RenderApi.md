# Interface: RenderApi

Defined in: [index.ts:7371](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L7371)

Pictures drawn in main (0.82.0, AD-6). The plugin gets bytes and saves them itself with
`api.vault`, so the one-writer rule holds.

## Methods

### tableToPng()

> **tableToPng**(`markdownTable`, `options?`): `Promise`\<[`TableImage`](TableImage.md)\>

Defined in: [index.ts:7383](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L7383)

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
