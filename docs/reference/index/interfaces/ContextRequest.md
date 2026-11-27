# Interface: ContextRequest

Defined in: index.ts:6601

What the kernel asks a context provider.

## Properties

### kind

> **kind**: `"selection"` \| `"chat"`

Defined in: index.ts:6603

Where the call is made: the selection box or the chat.

***

### path

> **path**: `string` \| `null`

Defined in: index.ts:6605

The open document's project-relative path, or null with none open.

***

### choice

> **choice**: `string` \| `null`

Defined in: index.ts:6607

What the writer picked on the chip (a `ContextChoice.id`); null for the default.
