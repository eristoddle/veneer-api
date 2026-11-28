# Function: createWikiResolver()

> **createWikiResolver**(`paths`): [`WikiResolver`](../type-aliases/WikiResolver.md)

Defined in: [index.ts:474](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L474)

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
