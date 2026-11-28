# Interface: ProjectSummary

Defined in: [index.ts:9007](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L9007)

What a plugin says about one project: plain data the kernel draws (AD-4).

## Example

```ts
const summary: ProjectSummary = { figures: [{ label: 'Entries', value: 12, unit: 'count' }] }
```

## Properties

### figures

> **figures**: [`ProjectFigure`](ProjectFigure.md)[]

Defined in: [index.ts:9008](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L9008)

***

### months?

> `optional` **months?**: [`ProjectMonthSeries`](ProjectMonthSeries.md)[]

Defined in: [index.ts:9009](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L9009)

***

### due?

> `optional` **due?**: [`ProjectDue`](ProjectDue.md)[]

Defined in: [index.ts:9010](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L9010)

***

### partial?

> `optional` **partial?**: `boolean`

Defined in: [index.ts:9012](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L9012)

True when the plugin could not look at everything (a read cap, a row it could not read).
