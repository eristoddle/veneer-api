# Interface: ProjectSummary

Defined in: [index.ts:9526](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9526)

What a plugin says about one project: plain data the kernel draws (AD-4).

## Example

```ts
const summary: ProjectSummary = { figures: [{ label: 'Entries', value: 12, unit: 'count' }] }
```

## Properties

### figures

> **figures**: [`ProjectFigure`](ProjectFigure.md)[]

Defined in: [index.ts:9527](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9527)

***

### months?

> `optional` **months?**: [`ProjectMonthSeries`](ProjectMonthSeries.md)[]

Defined in: [index.ts:9528](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9528)

***

### due?

> `optional` **due?**: [`ProjectDue`](ProjectDue.md)[]

Defined in: [index.ts:9529](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9529)

***

### partial?

> `optional` **partial?**: `boolean`

Defined in: [index.ts:9531](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L9531)

True when the plugin could not look at everything (a read cap, a row it could not read).
