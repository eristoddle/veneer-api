# Interface: ProjectsApi

Defined in: [index.ts:10017](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L10017)

The writer's list of projects (Epic 94), kept in the app, never in a project. A plugin sees
names and ids, never paths; main shows every folder picker and opens every folder. The list
names the writer's projects, so the manifest must say `needs: ["projects"]` (the install
warning shows it as "See and change your list of projects"); without it each call rejects
`projects/undeclared`. `registerSummary` needs no such word: its handler is only handed a
read-only reader on one project.

## Methods

### list()

> **list**(): `Promise`\<[`ProjectListEntry`](ProjectListEntry.md)[]\>

Defined in: [index.ts:10025](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L10025)

The listed projects, in the writer's order.

#### Returns

`Promise`\<[`ProjectListEntry`](ProjectListEntry.md)[]\>

#### Example

```ts
const all = await api.projects.list()
```

***

### add()

> **add**(): `Promise`\<[`ProjectListEntry`](ProjectListEntry.md) \| `null`\>

Defined in: [index.ts:10033](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L10033)

Shows the folder picker and lists the folder chosen; null when canceled.

#### Returns

`Promise`\<[`ProjectListEntry`](ProjectListEntry.md) \| `null`\>

#### Example

```ts
const added = await api.projects.add()
```

***

### addCurrent()

> **addCurrent**(): `Promise`\<[`ProjectListEntry`](ProjectListEntry.md) \| `null`\>

Defined in: [index.ts:10041](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L10041)

Lists the project open in this window; null when the window has none.

#### Returns

`Promise`\<[`ProjectListEntry`](ProjectListEntry.md) \| `null`\>

#### Example

```ts
await api.projects.addCurrent()
```

***

### addFromRecent()

> **addFromRecent**(): `Promise`\<[`RecentCandidate`](RecentCandidate.md)[]\>

Defined in: [index.ts:10049](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L10049)

The recent folders that are not listed yet.

#### Returns

`Promise`\<[`RecentCandidate`](RecentCandidate.md)[]\>

#### Example

```ts
const candidates = await api.projects.addFromRecent()
```

***

### addRecent()

> **addRecent**(`candidateId`): `Promise`\<[`ProjectListEntry`](ProjectListEntry.md) \| `null`\>

Defined in: [index.ts:10058](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L10058)

Lists one of the folders `addFromRecent` offered; null when it is gone or already listed.

#### Parameters

##### candidateId

`string`

#### Returns

`Promise`\<[`ProjectListEntry`](ProjectListEntry.md) \| `null`\>

#### Example

```ts
const [first] = await api.projects.addFromRecent()
if (first !== undefined) await api.projects.addRecent(first.id)
```

***

### remove()

> **remove**(`id`): `Promise`\<`void`\>

Defined in: [index.ts:10066](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L10066)

Takes a project off the list. The folder itself is never touched.

#### Parameters

##### id

`string`

#### Returns

`Promise`\<`void`\>

#### Example

```ts
await api.projects.remove('p1')
```

***

### update()

> **update**(`id`, `patch`): `Promise`\<[`ProjectListEntry`](ProjectListEntry.md)\>

Defined in: [index.ts:10074](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L10074)

Sets or clears a project's group or color. An unknown id rejects `projects/unknown`.

#### Parameters

##### id

`string`

##### patch

[`ProjectUpdate`](ProjectUpdate.md)

#### Returns

`Promise`\<[`ProjectListEntry`](ProjectListEntry.md)\>

#### Example

```ts
await api.projects.update('p1', { group: 'Clients', color: 2 })
```

***

### open()

> **open**(`id`, `options?`): `Promise`\<`void`\>

Defined in: [index.ts:10083](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L10083)

Opens a listed project in this window, or in a new one. With `file`, that document of the
project opens too (a path that leaves the project rejects `projects/outside`).

#### Parameters

##### id

`string`

##### options?

[`ProjectOpenOptions`](ProjectOpenOptions.md)

#### Returns

`Promise`\<`void`\>

#### Example

```ts
await api.projects.open('p1', { newWindow: true })
```

***

### search()

> **search**(`ids`, `query`, `options?`): `Promise`\<[`ProjectSearchHit`](ProjectSearchHit.md)[]\>

Defined in: [index.ts:10099](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L10099)

Searches the saved files of listed projects for `query` (0.95.0). Only ids from `list()`
count; any other id rejects `projects/unknown`, and more than `MAX_PROJECT_SEARCH_IDS` ids
reject `projects/bad-value`. The files are those `api.vault.search` reads: the project's
documents (markdown, and a plugin's own document types), never hidden files or folders (so never `.veneer/`), read from disk, so a
document's unsaved edits are not found. Hits come grouped by project in the order of `ids`,
at most `MAX_PROJECT_SEARCH_MATCHES` in all (or `options.limit`). A project whose folder is
gone adds nothing. Aborting `options.signal` rejects `projects/canceled`. An empty query
resolves to none; a query over `MAX_SEARCH_QUERY` characters rejects `vault/out-of-scope`.

#### Parameters

##### ids

`string`[]

##### query

`string`

##### options?

[`ProjectSearchOptions`](ProjectSearchOptions.md)

#### Returns

`Promise`\<[`ProjectSearchHit`](ProjectSearchHit.md)[]\>

#### Example

```ts
const hits = await api.projects.search(['p1', 'p2'], 'lighthouse', { limit: 20 })
for (const hit of hits) console.log(hit.projectName, hit.path, hit.line)
```

***

### reveal()

> **reveal**(`id`): `Promise`\<`void`\>

Defined in: [index.ts:10107](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L10107)

Shows a listed project's folder in the system file manager.

#### Parameters

##### id

`string`

#### Returns

`Promise`\<`void`\>

#### Example

```ts
await api.projects.reveal('p1')
```

***

### onChanged()

> **onChanged**(`handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:10116](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L10116)

Called when the list changes in any window (an add, a remove, an update, or a folder that went
missing). Returns a Disposable; it ends when the plugin unloads.

#### Parameters

##### handler

() => `void`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.projects.onChanged(() => void api.projects.list())
```

***

### reports()

> **reports**(`options?`): `Promise`\<[`ProjectReport`](ProjectReport.md)[]\>

Defined in: [index.ts:10126](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L10126)

Every listed project with its generic counts and the summaries the kernel ran for it, for a
dashboard across projects. Results are cached until a project changes; `refresh` runs them
again. A summary that failed or ran too long is a `note`, never a rejection.

#### Parameters

##### options?

###### refresh?

`boolean`

#### Returns

`Promise`\<[`ProjectReport`](ProjectReport.md)[]\>

#### Example

```ts
const reports = await api.projects.reports({ refresh: true })
```

***

### registerSummary()

> **registerSummary**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:10140](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L10140)

Attaches the handler for a summary the manifest declares in `contributes.projectSummaries`.
The kernel calls it with a read-only reader on one listed project of a matching type, and gives
up after `PROJECT_SUMMARY_TIMEOUT_MS`. A throw gives that project a "Couldn't summarize" note.
Returns a Disposable; it ends when the plugin unloads.

#### Parameters

##### id

`string`

##### handler

(`reader`, `context`) => `Promise`\<[`ProjectSummary`](ProjectSummary.md)\>

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
api.projects.registerSummary('my-plugin:summary', async (reader) => {
  const files = await reader.list()
  return { figures: [{ label: 'Files', value: files.length, unit: 'count' }] }
})
```
