# Function: markdownToDocx()

> **markdownToDocx**(`markdown`, `options?`): `Uint8Array`

Defined in: [index.ts:1125](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L1125)

The bytes of a minimal Word document (.docx) for markdown: headings, paragraphs, bold, italic,
code, quotes, and bullets, with no pictures or tables. Citations such as `[@key]` stay as text.
`api.compile.toDocx` calls it. Pure. Added in 0.71.0.

## Parameters

### markdown

`string`

### options?

[`CompileDocxOptions`](../interfaces/CompileDocxOptions.md) = `{}`

## Returns

`Uint8Array`

## Example

```ts
const bytes = markdownToDocx('# One\n\nIt was *dark*.\n', { title: 'My Book' })
console.log(bytes.byteLength > 0) // true
```
