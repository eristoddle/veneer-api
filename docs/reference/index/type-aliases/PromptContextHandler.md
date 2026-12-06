# Type Alias: PromptContextHandler

> **PromptContextHandler** = (`request`) => [`PromptContext`](../interfaces/PromptContext.md) \| `null` \| `Promise`\<[`PromptContext`](../interfaces/PromptContext.md) \| `null`\>

Defined in: [index.ts:6701](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L6701)

Answers the kernel's ask for story context; `null` means none for this file.

## Parameters

### request

[`PromptContextRequest`](../interfaces/PromptContextRequest.md)

## Returns

[`PromptContext`](../interfaces/PromptContext.md) \| `null` \| `Promise`\<[`PromptContext`](../interfaces/PromptContext.md) \| `null`\>
