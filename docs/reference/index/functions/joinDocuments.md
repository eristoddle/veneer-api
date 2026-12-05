# Function: joinDocuments()

> **joinDocuments**(`source`, `options`): `Promise`\<[`CompileJoinResult`](../interfaces/CompileJoinResult.md)\>

Defined in: [index.ts:858](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L858)

Join documents into one markdown text the way `api.compile.join` does, over any `source`. The
kernel and `createFakeHost` call it; a plugin has no need to, but it lets a test join a made-up
project. Rejects `compile/bad-options` with nothing to join. Added in 0.71.0.

## Parameters

### source

[`CompileSource`](../interfaces/CompileSource.md)

### options

[`CompileJoinOptions`](../interfaces/CompileJoinOptions.md)

## Returns

`Promise`\<[`CompileJoinResult`](../interfaces/CompileJoinResult.md)\>

## Example

```ts
const docs = new Map([['Chapters/one.md', '---\ntitle: One\n---\nHello world.\n']])
const joined = await joinDocuments(
  {
    list: async () => [{ path: 'Chapters/one.md', name: 'one.md', kind: 'file' }],
    order: async () => ['one.md'],
    read: async (path) => docs.get(path) ?? ''
  },
  { folders: ['Chapters'], headings: 'none' }
)
console.log(joined.markdown) // 'Hello world.\n'
```
