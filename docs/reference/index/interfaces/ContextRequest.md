# Interface: ContextRequest

Defined in: [index.ts:6331](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L6331)

What the kernel asks a context provider.

## Properties

### kind

> **kind**: `"selection"` \| `"chat"`

Defined in: [index.ts:6333](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L6333)

Where the call is made: the selection box or the chat.

***

### path

> **path**: `string` \| `null`

Defined in: [index.ts:6335](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L6335)

The open document's project-relative path, or null with none open.

***

### choice

> **choice**: `string` \| `null`

Defined in: [index.ts:6337](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L6337)

What the writer picked on the chip (a `ContextChoice.id`); null for the default.
