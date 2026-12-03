# Interface: ProjectReport

Defined in: [index.ts:9071](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L9071)

One listed project with its generic counts and every summary that ran for it (Epic 94).

## Example

```ts
const report: ProjectReport = { project: { id: 'p1', name: 'Pepper', type: null, typeTitle: null, group: null, color: null, missing: false, isCurrent: false }, counts: null, items: [] }
```

## Properties

### project

> **project**: [`ProjectListEntry`](ProjectListEntry.md)

Defined in: [index.ts:9072](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L9072)

***

### counts

> **counts**: [`ProjectCounts`](ProjectCounts.md) \| `null`

Defined in: [index.ts:9074](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L9074)

Null when the folder is gone or could not be counted.

***

### items

> **items**: [`ProjectReportItem`](ProjectReportItem.md)[]

Defined in: [index.ts:9075](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L9075)
