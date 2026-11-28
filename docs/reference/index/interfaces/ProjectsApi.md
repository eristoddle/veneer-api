# Interface: ProjectsApi

Defined in: [index.ts:9029](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L9029)

The writer's list of projects (Epic 94), kept in the app, never in a project. A plugin sees
names and ids, never paths; main shows every folder picker and opens every folder. The list
names the writer's projects, so the manifest must say `needs: ["projects"]` (the install
warning shows it as "See and change your list of projects"); without it each call rejects
`projects/undeclared`. `registerSummary` needs no such word: its handler is only handed a
read-only reader on one project.

## Methods

### list()

> **list**(): `Promise`\<[`ProjectListEntry`](ProjectListEntry.md)[]\>

Defined in: [index.ts:9037](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L9037)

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

Defined in: [index.ts:9045](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L9045)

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

Defined in: [index.ts:9053](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L9053)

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

Defined in: [index.ts:9061](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L9061)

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

Defined in: [index.ts:9070](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L9070)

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

Defined in: [index.ts:9078](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L9078)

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

Defined in: [index.ts:9086](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L9086)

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

Defined in: [index.ts:9094](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L9094)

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

Defined in: [index.ts:9102](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L9102)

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

Defined in: [index.ts:9111](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L9111)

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

### registerSummary()

> **registerSummary**(`id`, `handler`): [`Disposable`](Disposable.md)

Defined in: [index.ts:9125](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L9125)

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
