# Interface: ProjectSummary

Defined in: [index.ts:9901](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L9901)

What a plugin says about one project: plain data the kernel draws (AD-4).

## Example

```ts
const summary: ProjectSummary = { figures: [{ label: 'Entries', value: 12, unit: 'count' }] }
```

## Properties

### figures

> **figures**: [`ProjectFigure`](ProjectFigure.md)[]

Defined in: [index.ts:9902](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L9902)

***

### months?

> `optional` **months?**: [`ProjectMonthSeries`](ProjectMonthSeries.md)[]

Defined in: [index.ts:9903](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L9903)

***

### due?

> `optional` **due?**: [`ProjectDue`](ProjectDue.md)[]

Defined in: [index.ts:9904](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L9904)

***

### partial?

> `optional` **partial?**: `boolean`

Defined in: [index.ts:9906](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L9906)

True when the plugin could not look at everything (a read cap, a row it could not read).
