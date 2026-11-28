# Type Alias: PromptContextHandler

> **PromptContextHandler** = (`request`) => [`PromptContext`](../interfaces/PromptContext.md) \| `null` \| `Promise`\<[`PromptContext`](../interfaces/PromptContext.md) \| `null`\>

Defined in: [index.ts:6567](https://github.com/eristoddle/veneer/blob/c6b7b8000559bd98d7da1a88cba5a9380b8b3a36/packages/api/src/index.ts#L6567)

Answers the kernel's ask for story context; `null` means none for this file.

## Parameters

### request

[`PromptContextRequest`](../interfaces/PromptContextRequest.md)

## Returns

[`PromptContext`](../interfaces/PromptContext.md) \| `null` \| `Promise`\<[`PromptContext`](../interfaces/PromptContext.md) \| `null`\>
