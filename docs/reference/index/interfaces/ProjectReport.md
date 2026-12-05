# Interface: ProjectReport

Defined in: [index.ts:9403](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L9403)

One listed project with its generic counts and every summary that ran for it (Epic 94).

## Example

```ts
const report: ProjectReport = { project: { id: 'p1', name: 'Pepper', type: null, typeTitle: null, group: null, color: null, missing: false, isCurrent: false }, counts: null, items: [] }
```

## Properties

### project

> **project**: [`ProjectListEntry`](ProjectListEntry.md)

Defined in: [index.ts:9404](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L9404)

***

### counts

> **counts**: [`ProjectCounts`](ProjectCounts.md) \| `null`

Defined in: [index.ts:9406](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L9406)

Null when the folder is gone or could not be counted.

***

### items

> **items**: [`ProjectReportItem`](ProjectReportItem.md)[]

Defined in: [index.ts:9407](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L9407)
