# Function: wikiTargetFor()

> **wikiTargetFor**(`path`, `docPath`, `resolve`, `keepExtension?`): `string`

Defined in: [index.ts:521](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L521)

What to write inside `[[ ]]` to link `path` from `docPath`: the bare name when it resolves
back to that file, else the path. `.md` is left off unless `keepExtension`. Pure.

## Parameters

### path

`string`

### docPath

`string` \| `null`

### resolve

[`WikiResolver`](../type-aliases/WikiResolver.md)

### keepExtension?

`boolean` = `false`

## Returns

`string`

## Example

```ts
const resolve = createWikiResolver(['notes/a.md', 'b.md', 'notes/b.md'])
console.log(wikiTargetFor('notes/a.md', 'x.md', resolve)) // 'a' (only one file is named a)
console.log(wikiTargetFor('notes/b.md', 'x.md', resolve)) // 'notes/b' ('b' alone would find b.md)
```
