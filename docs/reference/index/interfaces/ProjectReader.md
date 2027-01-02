# Interface: ProjectReader

Defined in: [index.ts:9997](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L9997)

A read-only view of one listed project's folder, handed to a summary handler. It cannot write,
watch, or leave the folder: `..` and absolute paths reject `projects/outside`. Hidden
folders, links, and `node_modules` are never listed or read. Each file read is capped at
`PROJECT_READER_MAX_BYTES`, and a run reads at most `PROJECT_READER_MAX_FILES` files.

## Methods

### list()

> **list**(): `Promise`\<[`ProjectReaderEntry`](ProjectReaderEntry.md)[]\>

Defined in: [index.ts:10006](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L10006)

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

Defined in: [index.ts:10015](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L10015)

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

Defined in: [index.ts:10023](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L10023)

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
