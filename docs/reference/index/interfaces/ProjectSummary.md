# Interface: ProjectSummary

Defined in: [index.ts:9278](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L9278)

What a plugin says about one project: plain data the kernel draws (AD-4).

## Example

```ts
const summary: ProjectSummary = { figures: [{ label: 'Entries', value: 12, unit: 'count' }] }
```

## Properties

### figures

> **figures**: [`ProjectFigure`](ProjectFigure.md)[]

Defined in: [index.ts:9279](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L9279)

***

### months?

> `optional` **months?**: [`ProjectMonthSeries`](ProjectMonthSeries.md)[]

Defined in: [index.ts:9280](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L9280)

***

### due?

> `optional` **due?**: [`ProjectDue`](ProjectDue.md)[]

Defined in: [index.ts:9281](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L9281)

***

### partial?

> `optional` **partial?**: `boolean`

Defined in: [index.ts:9283](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L9283)

True when the plugin could not look at everything (a read cap, a row it could not read).
