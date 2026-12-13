# Interface: ContextRequest

Defined in: [index.ts:6815](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6815)

What the kernel asks a context provider.

## Properties

### kind

> **kind**: `"selection"` \| `"chat"`

Defined in: [index.ts:6817](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6817)

Where the call is made: the selection box or the chat.

***

### path

> **path**: `string` \| `null`

Defined in: [index.ts:6819](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6819)

The open document's project-relative path, or null with none open.

***

### choice

> **choice**: `string` \| `null`

Defined in: [index.ts:6821](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L6821)

What the writer picked on the chip (a `ContextChoice.id`); null for the default.
