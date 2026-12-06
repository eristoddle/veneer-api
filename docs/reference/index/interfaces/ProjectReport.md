# Interface: ProjectReport

Defined in: [index.ts:9472](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L9472)

One listed project with its generic counts and every summary that ran for it (Epic 94).

## Example

```ts
const report: ProjectReport = { project: { id: 'p1', name: 'Pepper', type: null, typeTitle: null, group: null, color: null, missing: false, isCurrent: false }, counts: null, items: [] }
```

## Properties

### project

> **project**: [`ProjectListEntry`](ProjectListEntry.md)

Defined in: [index.ts:9473](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L9473)

***

### counts

> **counts**: [`ProjectCounts`](ProjectCounts.md) \| `null`

Defined in: [index.ts:9475](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L9475)

Null when the folder is gone or could not be counted.

***

### items

> **items**: [`ProjectReportItem`](ProjectReportItem.md)[]

Defined in: [index.ts:9476](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L9476)
