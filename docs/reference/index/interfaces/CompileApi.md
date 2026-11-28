# Interface: CompileApi

Defined in: [index.ts:6364](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L6364)

`api.compile`: the shared join-in-order compile and the Word writer. Added in 0.71.0.

## Methods

### join()

> **join**(`options`): `Promise`\<[`CompileJoinResult`](CompileJoinResult.md)\>

Defined in: [index.ts:6376](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L6376)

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

Defined in: [index.ts:6387](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L6387)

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
