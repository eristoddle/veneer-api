# Interface: ContextRequest

Defined in: [index.ts:6887](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6887)

What the kernel asks a context provider.

## Properties

### kind

> **kind**: `"selection"` \| `"chat"`

Defined in: [index.ts:6889](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6889)

Where the call is made: the selection box or the chat.

***

### path

> **path**: `string` \| `null`

Defined in: [index.ts:6891](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6891)

The open document's project-relative path, or null with none open.

***

### choice

> **choice**: `string` \| `null`

Defined in: [index.ts:6893](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L6893)

What the writer picked on the chip (a `ContextChoice.id`); null for the default.
