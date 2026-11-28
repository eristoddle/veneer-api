# Interface: BlockRendererEntry

Defined in: [index.ts:2170](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L2170)

One available renderer as the kernel hands it to the editor (`EditorHost.setBlockRenderers`).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2171](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L2171)

***

### languages

> **languages**: `string`[]

Defined in: [index.ts:2172](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L2172)

***

### render

> **render**: [`BlockRenderer`](../type-aliases/BlockRenderer.md)

Defined in: [index.ts:2173](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L2173)

## Methods

### report()

> **report**(`err`): `void`

Defined in: [index.ts:2175](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L2175)

Called at most once per renderer per session with a failure; the kernel raises the notice.

#### Parameters

##### err

`unknown`

#### Returns

`void`
