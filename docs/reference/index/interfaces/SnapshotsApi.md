# Interface: SnapshotsApi

Defined in: [index.ts:7174](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7174)

`api.snapshots`: the copies of a document Veneer keeps on its own (when it opens, and at most
every five minutes while it changes), kept for seven days (Epic 128, 0.109.0). Read only: a
plugin cannot add or remove one. The path is a project path as `api.vault.read` takes it. The
text is the writer's document text: do not log it.

## Methods

### list()

> **list**(`path`): `Promise`\<[`SnapshotInfo`](SnapshotInfo.md)[]\>

Defined in: [index.ts:7185](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7185)

The kept copies of `path`, newest first; an empty list when there are none. Rejects
`vault/out-of-scope` for a path outside the open project.

#### Parameters

##### path

`string`

#### Returns

`Promise`\<[`SnapshotInfo`](SnapshotInfo.md)[]\>

#### Example

```ts
const copies = await api.snapshots.list('Posts/launch.md')
const newest = copies[0]
if (newest) console.log(new Date(newest.at).toISOString())
```

***

### read()

> **read**(`path`, `id`): `Promise`\<`string`\>

Defined in: [index.ts:7195](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7195)

The text of one kept copy. Rejects `vault/bad-snapshot` for an id that is not one of
`path`'s copies and `vault/out-of-scope` for a path outside the open project.

#### Parameters

##### path

`string`

##### id

`string`

#### Returns

`Promise`\<`string`\>

#### Example

```ts
const [newest] = await api.snapshots.list('Posts/launch.md')
const then = newest ? await api.snapshots.read('Posts/launch.md', newest.id) : ''
```
