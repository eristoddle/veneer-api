# Interface: ContextRequest

Defined in: [index.ts:6631](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L6631)

What the kernel asks a context provider.

## Properties

### kind

> **kind**: `"selection"` \| `"chat"`

Defined in: [index.ts:6633](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L6633)

Where the call is made: the selection box or the chat.

***

### path

> **path**: `string` \| `null`

Defined in: [index.ts:6635](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L6635)

The open document's project-relative path, or null with none open.

***

### choice

> **choice**: `string` \| `null`

Defined in: [index.ts:6637](https://github.com/eristoddle/veneer/blob/c9b6f52c56f343fbe23e3a48e49f0e5939db8365/packages/api/src/index.ts#L6637)

What the writer picked on the chip (a `ContextChoice.id`); null for the default.
