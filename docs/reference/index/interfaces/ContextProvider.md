# Interface: ContextProvider

Defined in: [index.ts:6804](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6804)

## Methods

### resolve()

> **resolve**(`request`, `signal`): [`ContextBlock`](ContextBlock.md) \| `Promise`\<[`ContextBlock`](ContextBlock.md) \| `null`\> \| `null`

Defined in: [index.ts:6806](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6806)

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

Defined in: [index.ts:6811](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L6811)

The entries of the chip's menu.

#### Parameters

##### request

[`ContextRequest`](ContextRequest.md)

#### Returns

[`ContextChoice`](ContextChoice.md)[] \| `Promise`\<[`ContextChoice`](ContextChoice.md)[]\>
