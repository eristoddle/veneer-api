# Interface: ContextProvider

Defined in: [index.ts:6730](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6730)

## Methods

### resolve()

> **resolve**(`request`, `signal`): [`ContextBlock`](ContextBlock.md) \| `Promise`\<[`ContextBlock`](ContextBlock.md) \| `null`\> \| `null`

Defined in: [index.ts:6732](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6732)

Returns the block for this request, or null to add nothing. Gets 3 seconds.

#### Parameters

##### request

[`ContextRequest`](ContextRequest.md)

##### signal

`AbortSignal`

#### Returns

[`ContextBlock`](ContextBlock.md) \| `Promise`\<[`ContextBlock`](ContextBlock.md) \| `null`\> \| `null`

***

### choices()?

> `optional` **choices**(`request`): [`ContextChoice`](ContextChoice.md)[] \| `Promise`\<[`ContextChoice`](ContextChoice.md)[]\>

Defined in: [index.ts:6737](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L6737)

The entries of the chip's menu.

#### Parameters

##### request

[`ContextRequest`](ContextRequest.md)

#### Returns

[`ContextChoice`](ContextChoice.md)[] \| `Promise`\<[`ContextChoice`](ContextChoice.md)[]\>
