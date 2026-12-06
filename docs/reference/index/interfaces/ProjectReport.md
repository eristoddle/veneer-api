# Interface: ProjectReport

Defined in: [index.ts:9601](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L9601)

One listed project with its generic counts and every summary that ran for it (Epic 94).

## Example

```ts
const report: ProjectReport = { project: { id: 'p1', name: 'Pepper', type: null, typeTitle: null, group: null, color: null, missing: false, isCurrent: false }, counts: null, items: [] }
```

## Properties

### project

> **project**: [`ProjectListEntry`](ProjectListEntry.md)

Defined in: [index.ts:9602](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L9602)

***

### counts

> **counts**: [`ProjectCounts`](ProjectCounts.md) \| `null`

Defined in: [index.ts:9604](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L9604)

Null when the folder is gone or could not be counted.

***

### items

> **items**: [`ProjectReportItem`](ProjectReportItem.md)[]

Defined in: [index.ts:9605](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L9605)
