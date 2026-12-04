# Interface: BlockRendererEntry

Defined in: [index.ts:2181](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L2181)

One available renderer as the kernel hands it to the editor (`EditorHost.setBlockRenderers`).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2182](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L2182)

***

### languages

> **languages**: `string`[]

Defined in: [index.ts:2183](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L2183)

***

### render

> **render**: [`BlockRenderer`](../type-aliases/BlockRenderer.md)

Defined in: [index.ts:2184](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L2184)

## Methods

### report()

> **report**(`err`): `void`

Defined in: [index.ts:2186](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L2186)

Called at most once per renderer per session with a failure; the kernel raises the notice.

#### Parameters

##### err

`unknown`

#### Returns

`void`
