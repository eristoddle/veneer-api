# Function: createWikiResolver()

> **createWikiResolver**(`paths`): [`WikiResolver`](../type-aliases/WikiResolver.md)

Defined in: [index.ts:422](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L422)

A wikilink resolver over `paths` (the project's file paths, as `api.vault.list` gives them),
with Obsidian's rule simplified: a target with a `/` is a project-relative path (`.md` added
when missing); a bare name matches a file of that name anywhere, preferring the document's own
folder, then the shortest path, then alphabetical. Case-insensitive. Pure.

## Parameters

### paths

readonly `string`[]

## Returns

[`WikiResolver`](../type-aliases/WikiResolver.md)

## Example

```ts
const resolve = createWikiResolver(['notes/a.md', 'b.md', 'notes/b.md'])
console.log(resolve('notes/a.md', 'b')) // 'notes/b.md' (same folder wins)
console.log(resolve('x.md', 'b')) // 'b.md' (shortest path)
console.log(resolve('x.md', 'missing')) // null
```
