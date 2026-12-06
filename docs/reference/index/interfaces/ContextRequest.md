# Interface: ContextRequest

Defined in: [index.ts:6753](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6753)

What the kernel asks a context provider.

## Properties

### kind

> **kind**: `"selection"` \| `"chat"`

Defined in: [index.ts:6755](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6755)

Where the call is made: the selection box or the chat.

***

### path

> **path**: `string` \| `null`

Defined in: [index.ts:6757](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6757)

The open document's project-relative path, or null with none open.

***

### choice

> **choice**: `string` \| `null`

Defined in: [index.ts:6759](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L6759)

What the writer picked on the chip (a `ContextChoice.id`); null for the default.
