# Interface: ToolInput

Defined in: [index.ts:4069](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L4069)

What a tool handler receives; the fields it declared in `context` are present.

## Properties

### selection

> **selection**: \{ `text`: `string`; `from`: `number`; `to`: `number`; \} \| `null`

Defined in: [index.ts:4071](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L4071)

The selected text and its range, or null with nothing selected.

***

### more?

> `optional` **more?**: `boolean`

Defined in: [index.ts:4076](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L4076)

True when the writer picked the `more` row of this tool's earlier `replace` Result: answer
with only the extra options (as one or more `groups`), not the first ones again.

***

### paragraph?

> `optional` **paragraph?**: `string`

Defined in: [index.ts:4077](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L4077)

***

### section?

> `optional` **section?**: `string`

Defined in: [index.ts:4078](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L4078)

***

### title?

> `optional` **title?**: `string`

Defined in: [index.ts:4079](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L4079)

***

### frontmatter?

> `optional` **frontmatter?**: `string`

Defined in: [index.ts:4080](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L4080)

***

### document?

> `optional` **document?**: `string`

Defined in: [index.ts:4081](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L4081)
