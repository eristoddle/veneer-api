# Interface: ContextProviderContribution

Defined in: [index.ts:6809](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L6809)

`contributes.contextProviders` (Story 77.1, AD-5): the plugin adds a block of text to the
selection box's and the chat's model calls, such as a writing voice. `title` (1 to 24
characters) names the chip the writer sees; `description` (up to 200) shows in the install
warning and the chip's tooltip. `files` (up to 12) are the only files the provider can read
through `api.context.files`: a plain relative path (`voice.md`, `.content-tools/voice-profile.md`)
or one folder level with `*.md` (`.content-tools/voice-samples/*.md`), looked up in each folder
from the document's folder to the project root. No `..`, no leading `/`, no `**`. One provider
per plugin.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:6810](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L6810)

***

### title

> **title**: `string`

Defined in: [index.ts:6811](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L6811)

***

### description

> **description**: `string`

Defined in: [index.ts:6812](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L6812)

***

### files?

> `optional` **files?**: `string`[]

Defined in: [index.ts:6813](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L6813)
