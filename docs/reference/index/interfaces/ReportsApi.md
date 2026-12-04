# Interface: ReportsApi

Defined in: [index.ts:7380](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L7380)

A plugin's saved reports (Epic 104, 0.94.0): one JSON file per run, per document, in the open
project at `.veneer/reports/<pluginId>/<document>/<id>.json`, written atomically, so history
syncs and goes into git with the manuscript. Needs `"needs": ["reports"]` in the manifest. A
plugin reaches only its own reports. Nothing is written until the first save. A loose file has
no project: every call rejects `reports/no-project`. Nothing is logged but ids and byte counts.
Use it for a result that took time or money to make; use `projectData` for small settings.

## Methods

### save()

> **save**(`docPath`, `report`): `Promise`\<[`ReportEntry`](ReportEntry.md)\>

Defined in: [index.ts:7395](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L7395)

Saves one run's report for `docPath` and returns its entry. Rejects `reports/too-big` over
2 MB and `reports/invalid` for a report that is not plain JSON.

#### Parameters

##### docPath

`string`

##### report

[`ReportInput`](ReportInput.md)

#### Returns

`Promise`\<[`ReportEntry`](ReportEntry.md)\>

#### Example

```ts
const entry = await api.reports.save('essays/sleep.md', {
  title: 'Sapling, 82% likely AI',
  summary: 'Mixed',
  data: { score: 0.82, passages: [{ text: 'First, it is important to note', score: 0.97 }] }
})
console.log(entry.id, entry.bytes)
```

***

### list()

> **list**(`docPath`): `Promise`\<[`ReportList`](ReportList.md)\>

Defined in: [index.ts:7406](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L7406)

The reports for `docPath`, newest first, without their `data`, and the folder's total size.

#### Parameters

##### docPath

`string`

#### Returns

`Promise`\<[`ReportList`](ReportList.md)\>

#### Example

```ts
const { entries, totalBytes } = await api.reports.list('essays/sleep.md')
for (const entry of entries) console.log(entry.createdAt, entry.title)
console.log(`${totalBytes} bytes in all`)
```

***

### read()

> **read**(`id`): `Promise`\<[`SavedReport`](SavedReport.md)\>

Defined in: [index.ts:7417](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L7417)

The full report with this id. Rejects `reports/not-found`.

#### Parameters

##### id

`string`

#### Returns

`Promise`\<[`SavedReport`](SavedReport.md)\>

#### Example

```ts
const { entries } = await api.reports.list('essays/sleep.md')
const report = await api.reports.read(entries[0].id)
console.log(report.title, report.data)
```

***

### remove()

> **remove**(`id`): `Promise`\<`void`\>

Defined in: [index.ts:7427](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L7427)

Removes the report with this id; one that is not saved is ignored.

#### Parameters

##### id

`string`

#### Returns

`Promise`\<`void`\>

#### Example

```ts
const { entries } = await api.reports.list('essays/sleep.md')
await api.reports.remove(entries[0].id)
```

***

### removeOlder()

> **removeOlder**(`docPath`, `keep`): `Promise`\<`number`\>

Defined in: [index.ts:7438](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L7438)

Keeps the newest `keep` reports for `docPath` and removes the rest; `keep` of 0 removes them
all. Resolves to how many were removed.

#### Parameters

##### docPath

`string`

##### keep

`number`

#### Returns

`Promise`\<`number`\>

#### Example

```ts
const gone = await api.reports.removeOlder('essays/sleep.md', 1)
console.log(`${gone} older reports deleted`)
```

***

### listOrphans()

> **listOrphans**(): `Promise`\<[`ReportOrphan`](ReportOrphan.md)[]\>

Defined in: [index.ts:7448](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L7448)

The documents that have reports but are no longer in the project, so a plugin can offer to
delete them. A deleted document keeps its reports until the writer says otherwise.

#### Returns

`Promise`\<[`ReportOrphan`](ReportOrphan.md)[]\>

#### Example

```ts
for (const orphan of await api.reports.listOrphans()) console.log(orphan.docPath, orphan.count)
```

***

### onChanged()

> **onChanged**(`listener`): [`Disposable`](Disposable.md)

Defined in: [index.ts:7458](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L7458)

Calls `listener` when this window saves or removes one of this plugin's reports.

#### Parameters

##### listener

(`event`) => `void`

#### Returns

[`Disposable`](Disposable.md)

#### Example

```ts
const subscription = api.reports.onChanged(({ docPath }) => console.log('reports changed for', docPath))
subscription.dispose()
```
