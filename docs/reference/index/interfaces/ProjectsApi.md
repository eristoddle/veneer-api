# Interface: ProjectsApi

Defined in: [index.ts:9247](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9247)

The writer's list of projects (Epic 94), kept in the app, never in a project. A plugin sees
names and ids, never paths; main shows every folder picker and opens every folder. The list
names the writer's projects, so the manifest must say `needs: ["projects"]` (the install
warning shows it as "See and change your list of projects"); without it each call rejects
`projects/undeclared`. `registerSummary` needs no such word: its handler is only handed a
read-only reader on one project.

## Methods

### list()

> **list**(): `Promise`\<[`ProjectListEntry`](ProjectListEntry.md)[]\>

Defined in: [index.ts:9255](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9255)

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

Defined in: [index.ts:9263](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9263)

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

Defined in: [index.ts:9271](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9271)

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

Defined in: [index.ts:9279](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9279)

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

Defined in: [index.ts:9288](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9288)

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

Defined in: [index.ts:9296](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9296)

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

Defined in: [index.ts:9304](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9304)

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

Defined in: [index.ts:9312](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9312)

Opens a listed project in this window, or in a new one.

#### Parameters

##### id

`string`

##### options?

###### newWindow?

`boolean`

#### Returns

`Promise`\<`void`\>

#### Example

```ts
await api.projects.open('p1', { newWindow: true })
```

***

### reveal()

> **reveal**(`id`): `Promise`\<`void`\>

Defined in: [index.ts:9320](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9320)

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

Defined in: [index.ts:9329](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9329)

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

Defined in: [index.ts:9339](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9339)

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

Defined in: [index.ts:9353](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L9353)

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
