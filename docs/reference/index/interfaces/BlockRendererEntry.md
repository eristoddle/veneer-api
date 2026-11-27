# Interface: BlockRendererEntry

Defined in: index.ts:2160

One available renderer as the kernel hands it to the editor (`EditorHost.setBlockRenderers`).

## Properties

### id

> **id**: `string`

Defined in: index.ts:2161

***

### languages

> **languages**: `string`[]

Defined in: index.ts:2162

***

### render

> **render**: [`BlockRenderer`](../type-aliases/BlockRenderer.md)

Defined in: index.ts:2163

## Methods

### report()

> **report**(`err`): `void`

Defined in: index.ts:2165

Called at most once per renderer per session with a failure; the kernel raises the notice.

#### Parameters

##### err

`unknown`

#### Returns

`void`
