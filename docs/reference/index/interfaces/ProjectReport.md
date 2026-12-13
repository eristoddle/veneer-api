# Interface: ProjectReport

Defined in: [index.ts:9742](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L9742)

One listed project with its generic counts and every summary that ran for it (Epic 94).

## Example

```ts
const report: ProjectReport = { project: { id: 'p1', name: 'Pepper', type: null, typeTitle: null, group: null, color: null, missing: false, isCurrent: false }, counts: null, items: [] }
```

## Properties

### project

> **project**: [`ProjectListEntry`](ProjectListEntry.md)

Defined in: [index.ts:9743](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L9743)

***

### counts

> **counts**: [`ProjectCounts`](ProjectCounts.md) \| `null`

Defined in: [index.ts:9745](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L9745)

Null when the folder is gone or could not be counted.

***

### items

> **items**: [`ProjectReportItem`](ProjectReportItem.md)[]

Defined in: [index.ts:9746](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L9746)
