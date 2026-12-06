# Type Alias: PromptContextHandler

> **PromptContextHandler** = (`request`) => [`PromptContext`](../interfaces/PromptContext.md) \| `null` \| `Promise`\<[`PromptContext`](../interfaces/PromptContext.md) \| `null`\>

Defined in: [index.ts:6736](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L6736)

Answers the kernel's ask for story context; `null` means none for this file.

## Parameters

### request

[`PromptContextRequest`](../interfaces/PromptContextRequest.md)

## Returns

[`PromptContext`](../interfaces/PromptContext.md) \| `null` \| `Promise`\<[`PromptContext`](../interfaces/PromptContext.md) \| `null`\>
