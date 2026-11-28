# Interface: ContextProvider

Defined in: [index.ts:6652](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6652)

## Methods

### resolve()

> **resolve**(`request`, `signal`): [`ContextBlock`](ContextBlock.md) \| `Promise`\<[`ContextBlock`](ContextBlock.md) \| `null`\> \| `null`

Defined in: [index.ts:6654](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6654)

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

Defined in: [index.ts:6659](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6659)

The entries of the chip's menu.

#### Parameters

##### request

[`ContextRequest`](ContextRequest.md)

#### Returns

[`ContextChoice`](ContextChoice.md)[] \| `Promise`\<[`ContextChoice`](ContextChoice.md)[]\>
