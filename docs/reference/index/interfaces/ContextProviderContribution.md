# Interface: ContextProviderContribution

Defined in: [index.ts:6537](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6537)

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

Defined in: [index.ts:6538](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6538)

***

### title

> **title**: `string`

Defined in: [index.ts:6539](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6539)

***

### description

> **description**: `string`

Defined in: [index.ts:6540](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6540)

***

### files?

> `optional` **files?**: `string`[]

Defined in: [index.ts:6541](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L6541)
