# Interface: ToolContribution

Defined in: [index.ts:4046](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4046)

A selection-box tool (FR-23, AD-5, AD-10). `id` is `<pluginId>:<name>`. Everything here comes
from the manifest; a handler attaches by ID with `api.tools.handle`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:4047](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4047)

***

### name

> **name**: `string`

Defined in: [index.ts:4048](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4048)

***

### description

> **description**: `string`

Defined in: [index.ts:4049](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4049)

***

### keywords?

> `optional` **keywords?**: `string`[]

Defined in: [index.ts:4051](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4051)

Extra words the palette and the `/` list match as if they were in the name (Story 18.4).

***

### appliesTo

> **appliesTo**: (`"word"` \| `"phrase"` \| `"sentence"` \| `"paragraph"` \| `"any"`)[]

Defined in: [index.ts:4053](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4053)

The selection kinds it works on; never empty.

***

### worksWithoutSelection

> **worksWithoutSelection**: `boolean`

Defined in: [index.ts:4055](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4055)

Offered when nothing is selected (Cmd+J at the caret). Default false.

***

### needsProvider

> **needsProvider**: `boolean`

Defined in: [index.ts:4057](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4057)

Needs a configured model provider. Default false.

***

### context

> **context**: (`"paragraph"` \| `"document"` \| `"selection"` \| `"section"` \| `"title"` \| `"frontmatter"`)[]

Defined in: [index.ts:4059](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4059)

The context the kernel assembles for the handler; never empty. Default `['selection']`.

***

### readOnly

> **readOnly**: `boolean`

Defined in: [index.ts:4061](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4061)

Never changes the text by itself; results are for reading. Default false.

***

### canAskModel?

> `optional` **canAskModel?**: `boolean`

Defined in: [index.ts:4068](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4068)

The tool works without a model, but its handler may ask `api.providers` for more when the
writer picks the Result's `more` row. Unlike `needsProvider`, the tool stays available while
AI features are off (the handler's model call is refused then, and the kernel only draws
the `more` row when they are on). Default false.

***

### projectRules?

> `optional` **projectRules?**: `boolean`

Defined in: [index.ts:4076](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4076)

Whether the kernel adds the project's rules files (AGENTS.md and CLAUDE.md, nearest folder
first, for the writer's folders they said yes to) as a system message to every model call this
tool's handler makes through `api.providers`. Default true; set `false` for a tool whose calls
rules make no sense in (for example a pure grammar check). The handler never sees the rules
text; the kernel adds it on the way out. Added in 0.80.0.

***

### pluginContext?

> `optional` **pluginContext?**: `boolean`

Defined in: [index.ts:4082](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L4082)

Whether the kernel adds the blocks plugins provide through `contributes.contextProviders` (a
voice, say) to every model call this tool's handler makes. Default true; set `false` for a
tool whose model call returns no prose for the document (a check, a report). Added in 0.84.0.
