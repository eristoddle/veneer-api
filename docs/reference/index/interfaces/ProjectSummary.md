# Interface: ProjectSummary

Defined in: [index.ts:9018](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L9018)

What a plugin says about one project: plain data the kernel draws (AD-4).

## Example

```ts
const summary: ProjectSummary = { figures: [{ label: 'Entries', value: 12, unit: 'count' }] }
```

## Properties

### figures

> **figures**: [`ProjectFigure`](ProjectFigure.md)[]

Defined in: [index.ts:9019](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L9019)

***

### months?

> `optional` **months?**: [`ProjectMonthSeries`](ProjectMonthSeries.md)[]

Defined in: [index.ts:9020](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L9020)

***

### due?

> `optional` **due?**: [`ProjectDue`](ProjectDue.md)[]

Defined in: [index.ts:9021](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L9021)

***

### partial?

> `optional` **partial?**: `boolean`

Defined in: [index.ts:9023](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L9023)

True when the plugin could not look at everything (a read cap, a row it could not read).
