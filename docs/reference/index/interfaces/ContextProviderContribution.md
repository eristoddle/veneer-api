# Interface: ContextProviderContribution

Defined in: [index.ts:6603](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6603)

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

Defined in: [index.ts:6604](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6604)

***

### title

> **title**: `string`

Defined in: [index.ts:6605](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6605)

***

### description

> **description**: `string`

Defined in: [index.ts:6606](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6606)

***

### files?

> `optional` **files?**: `string`[]

Defined in: [index.ts:6607](https://github.com/eristoddle/veneer/blob/00df7b93cc88969976d9df948b66c3d29861c289/packages/api/src/index.ts#L6607)
