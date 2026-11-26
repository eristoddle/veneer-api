# Interface: ContextProvider

Defined in: [index.ts:6408](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L6408)

## Methods

### resolve()

> **resolve**(`request`, `signal`): [`ContextBlock`](ContextBlock.md) \| `Promise`\<[`ContextBlock`](ContextBlock.md) \| `null`\> \| `null`

Defined in: [index.ts:6410](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L6410)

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

Defined in: [index.ts:6415](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L6415)

The entries of the chip's menu.

#### Parameters

##### request

[`ContextRequest`](ContextRequest.md)

#### Returns

[`ContextChoice`](ContextChoice.md)[] \| `Promise`\<[`ContextChoice`](ContextChoice.md)[]\>
