# Function: markdownToDocx()

> **markdownToDocx**(`markdown`, `options?`): `Uint8Array`

Defined in: [index.ts:1125](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L1125)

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
