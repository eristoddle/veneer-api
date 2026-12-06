# Interface: ProjectReader

Defined in: [index.ts:9367](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9367)

A read-only view of one listed project's folder, handed to a summary handler. It cannot write,
watch, or leave the folder: `..` and absolute paths reject `projects/outside`. Hidden
folders, links, and `node_modules` are never listed or read. Each file read is capped at
`PROJECT_READER_MAX_BYTES`, and a run reads at most `PROJECT_READER_MAX_FILES` files.

## Methods

### list()

> **list**(): `Promise`\<[`ProjectReaderEntry`](ProjectReaderEntry.md)[]\>

Defined in: [index.ts:9376](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9376)

Every readable file in the project, sorted by path. Listing does not
count against the read cap.

#### Returns

`Promise`\<[`ProjectReaderEntry`](ProjectReaderEntry.md)[]\>

#### Example

```ts
const logs = (await reader.list()).filter((f) => f.path.endsWith('log.csv'))
```

***

### read()

> **read**(`path`): `Promise`\<`string`\>

Defined in: [index.ts:9385](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9385)

A markdown, text, CSV, JSON, or YAML file's text, with `\n` line endings. A path outside the
project rejects `projects/outside`; one that is too large or gone rejects `projects/unreadable`.

#### Parameters

##### path

`string`

#### Returns

`Promise`\<`string`\>

#### Example

```ts
const csv = await reader.read('invoices/ledger.csv')
```

***

### query()

> **query**(`query`): `Promise`\<[`VaultQueryResult`](VaultQueryResult.md)\>

Defined in: [index.ts:9393](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9393)

Markdown files whose frontmatter or tags match, as `api.vault.query` answers for the open project.

#### Parameters

##### query

[`ProjectReaderQuery`](ProjectReaderQuery.md)

#### Returns

`Promise`\<[`VaultQueryResult`](VaultQueryResult.md)\>

#### Example

```ts
const { results } = await reader.query({ frontmatter: { status: 'open' } })
```
