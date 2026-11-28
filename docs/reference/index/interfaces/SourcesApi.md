# Interface: SourcesApi

Defined in: [index.ts:6835](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6835)

Read-only folders the writer grants a plugin (Story 27.1, AD-6): a notes vault, a research
folder. The manifest must say `needs: ["sourceFolders"]` (the install warning shows it as
"Read folders you choose, outside your project"). The writer picks each folder in a native
dialog; main keeps the real path and checks every call stays inside it, refusing `..`,
absolute paths, and links that leave the folder. There is no write, rename, or delete here.
Removing the plugin removes its grants.

## Methods

### pickFolder()

> **pickFolder**(`label?`): `Promise`\<[`SourceFolder`](SourceFolder.md) \| `null`\>

Defined in: [index.ts:6845](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6845)

Opens the folder dialog; resolves with the granted folder, or null when the writer cancels.
Choosing a folder the plugin already has returns the existing grant.

#### Parameters

##### label?

`string`

#### Returns

`Promise`\<[`SourceFolder`](SourceFolder.md) \| `null`\>

#### Example

```ts
const vault = await api.sources.pickFolder('Choose your notes folder')
if (vault) console.log(`Granted ${vault.name}`)
```

***

### folders()

> **folders**(): `Promise`\<[`SourceFolder`](SourceFolder.md)[]\>

Defined in: [index.ts:6853](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6853)

The folders this plugin was granted.

#### Returns

`Promise`\<[`SourceFolder`](SourceFolder.md)[]\>

#### Example

```ts
for (const folder of await api.sources.folders()) console.log(folder.name)
```

***

### remove()

> **remove**(`id`): `Promise`\<`void`\>

Defined in: [index.ts:6862](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6862)

Forgets a grant; the folder itself is untouched. An unknown ID is ignored.

#### Parameters

##### id

`string`

#### Returns

`Promise`\<`void`\>

#### Example

```ts
const [{ id: folderId }] = await api.sources.folders()
await api.sources.remove(folderId)
```

***

### list()

> **list**(`id`, `dir?`, `options?`): `Promise`\<[`SourceEntry`](SourceEntry.md)[]\>

Defined in: [index.ts:6876](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6876)

The folders and markdown or text files directly inside `dir` (the granted folder's top when
left out), folders first, skipping `.obsidian`, `.git`, `.trash`, `node_modules`, and hidden
files. Rejects `sources/out-of-scope` for a path that leaves the folder. Each entry carries
`modified` and `size`. With `{ files: 'all' }` (0.88.0) every file kind is listed, not only
notes; hidden files and the skipped folders stay skipped.

#### Parameters

##### id

`string`

##### dir?

`string`

##### options?

[`SourceListOptions`](SourceListOptions.md)

#### Returns

`Promise`\<[`SourceEntry`](SourceEntry.md)[]\>

#### Example

```ts
const [{ id: folderId }] = await api.sources.folders()
const entries = await api.sources.list(folderId, 'Projects', { files: 'all' })
console.log(entries.map((e) => e.name))
```

***

### stat()

> **stat**(`id`, `path`): `Promise`\<[`SourceStat`](SourceStat.md)\>

Defined in: [index.ts:6887](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6887)

The kind, size, and modified time of one file or folder, such as a token file whose age a
widget shows. Rejects `sources/out-of-scope` or `sources/not-found`. Added in 0.88.0.

#### Parameters

##### id

`string`

##### path

`string`

#### Returns

`Promise`\<[`SourceStat`](SourceStat.md)\>

#### Example

```ts
const [{ id: folderId }] = await api.sources.folders()
const info = await api.sources.stat(folderId, 'token.json')
console.log(info.modified)
```

***

### read()

> **read**(`id`, `path`): `Promise`\<`string`\>

Defined in: [index.ts:6898](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6898)

One markdown or plain-text file's text, up to `MAX_SOURCE_READ_BYTES`. Rejects
`sources/out-of-scope`, `sources/not-found`, or `sources/unreadable`.

#### Parameters

##### id

`string`

##### path

`string`

#### Returns

`Promise`\<`string`\>

#### Example

```ts
const [{ id: folderId }] = await api.sources.folders()
const text = await api.sources.read(folderId, 'Ideas/Island.md')
console.log(text.length)
```

***

### search()

> **search**(`id`, `query`, `options?`, `signal?`): `Promise`\<[`SourceHit`](SourceHit.md)[]\>

Defined in: [index.ts:6912](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6912)

Searches the folder's `.md` files for `query` (case-insensitive, literal) in their text and
titles, skipping the folders `list` skips. It gives up after about two seconds per folder
and returns what it found, at most `limit` hits (`MAX_SOURCE_HITS` at most), notes whose
title matches first. Aborting `signal` rejects with `canceled` and stops the walk at the
next file, so a cancelled search of a huge folder stops reading.

#### Parameters

##### id

`string`

##### query

`string`

##### options?

[`SourceSearchOptions`](SourceSearchOptions.md)

##### signal?

`AbortSignal`

#### Returns

`Promise`\<[`SourceHit`](SourceHit.md)[]\>

#### Example

```ts
const [{ id: folderId }] = await api.sources.folders()
const hits = await api.sources.search(folderId, 'lighthouse', { limit: 10 })
console.log(hits.map((h) => h.title))
```
