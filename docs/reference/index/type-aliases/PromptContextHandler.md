# Type Alias: PromptContextHandler

> **PromptContextHandler** = (`request`) => [`PromptContext`](../interfaces/PromptContext.md) \| `null` \| `Promise`\<[`PromptContext`](../interfaces/PromptContext.md) \| `null`\>

Defined in: [index.ts:7114](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L7114)

Answers the kernel's ask for story context; `null` means none for this file.

## Parameters

### request

[`PromptContextRequest`](../interfaces/PromptContextRequest.md)

## Returns

[`PromptContext`](../interfaces/PromptContext.md) \| `null` \| `Promise`\<[`PromptContext`](../interfaces/PromptContext.md) \| `null`\>
