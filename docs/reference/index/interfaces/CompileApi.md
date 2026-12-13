# Interface: CompileApi

Defined in: [index.ts:6561](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6561)

`api.compile`: the shared join-in-order compile and the Word writer. Added in 0.71.0.

## Methods

### join()

> **join**(`options`): `Promise`\<[`CompileJoinResult`](CompileJoinResult.md)\>

Defined in: [index.ts:6573](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6573)

Reads the documents of `folders` (each in Files-panel order, so a manual order counts) and
`files`, and joins them into one markdown text. Rejects `compile/bad-options` with nothing
to join or over `MAX_COMPILE_DOCUMENTS`, and `vault/read-failed` for a file it cannot read.

#### Parameters

##### options

[`CompileJoinOptions`](CompileJoinOptions.md)

#### Returns

`Promise`\<[`CompileJoinResult`](CompileJoinResult.md)\>

#### Example

```ts
const book = await api.compile.join({ folders: ['Manuscript'], separator: '* * *' })
console.log(book.parts.map((p) => p.title))
```

***

### toDocx()

> **toDocx**(`markdown`, `options?`): `Uint8Array`

Defined in: [index.ts:6584](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6584)

The bytes of a simple Word document for `markdown` (see `markdownToDocx`), ready for
`api.export.saveAs`.

#### Parameters

##### markdown

`string`

##### options?

[`CompileDocxOptions`](CompileDocxOptions.md)

#### Returns

`Uint8Array`

#### Example

```ts
const bytes = api.compile.toDocx('# One\n\nHello.\n', { title: 'My Book' })
await api.export.saveAs({ suggestedName: 'My Book.docx', data: bytes })
```
