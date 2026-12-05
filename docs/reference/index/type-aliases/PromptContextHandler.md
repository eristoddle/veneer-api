# Type Alias: PromptContextHandler

> **PromptContextHandler** = (`request`) => [`PromptContext`](../interfaces/PromptContext.md) \| `null` \| `Promise`\<[`PromptContext`](../interfaces/PromptContext.md) \| `null`\>

Defined in: [index.ts:6579](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L6579)

Answers the kernel's ask for story context; `null` means none for this file.

## Parameters

### request

[`PromptContextRequest`](../interfaces/PromptContextRequest.md)

## Returns

[`PromptContext`](../interfaces/PromptContext.md) \| `null` \| `Promise`\<[`PromptContext`](../interfaces/PromptContext.md) \| `null`\>
