# Interface: PaletteItem

Defined in: [index.ts:3296](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3296)

One item a palette provider lists. The kernel matches the query's words against `label` and
`detail` together, lists recent picks first, and draws `detail` beside the label in quieter
text (a file's folder).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3297](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3297)

***

### label

> **label**: `string`

Defined in: [index.ts:3298](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3298)

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:3299](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L3299)
