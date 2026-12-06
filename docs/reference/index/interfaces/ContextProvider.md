# Interface: ContextProvider

Defined in: [index.ts:6778](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6778)

## Methods

### resolve()

> **resolve**(`request`, `signal`): [`ContextBlock`](ContextBlock.md) \| `Promise`\<[`ContextBlock`](ContextBlock.md) \| `null`\> \| `null`

Defined in: [index.ts:6780](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6780)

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

Defined in: [index.ts:6785](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L6785)

The entries of the chip's menu.

#### Parameters

##### request

[`ContextRequest`](ContextRequest.md)

#### Returns

[`ContextChoice`](ContextChoice.md)[] \| `Promise`\<[`ContextChoice`](ContextChoice.md)[]\>
