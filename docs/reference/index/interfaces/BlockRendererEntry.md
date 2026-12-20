# Interface: BlockRendererEntry

Defined in: [index.ts:2335](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2335)

One available renderer as the kernel hands it to the editor (`EditorHost.setBlockRenderers`).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2336](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2336)

***

### languages

> **languages**: `string`[]

Defined in: [index.ts:2337](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2337)

***

### render

> **render**: [`BlockRenderer`](../type-aliases/BlockRenderer.md)

Defined in: [index.ts:2338](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2338)

## Methods

### report()

> **report**(`err`): `void`

Defined in: [index.ts:2340](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L2340)

Called at most once per renderer per session with a failure; the kernel raises the notice.

#### Parameters

##### err

`unknown`

#### Returns

`void`
