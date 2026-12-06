# Interface: ToolContribution

Defined in: [index.ts:4142](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4142)

A selection-box tool (FR-23, AD-5, AD-10). `id` is `<pluginId>:<name>`. Everything here comes
from the manifest; a handler attaches by ID with `api.tools.handle`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:4143](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4143)

***

### name

> **name**: `string`

Defined in: [index.ts:4144](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4144)

***

### description

> **description**: `string`

Defined in: [index.ts:4145](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4145)

***

### keywords?

> `optional` **keywords?**: `string`[]

Defined in: [index.ts:4147](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4147)

Extra words the palette and the `/` list match as if they were in the name (Story 18.4).

***

### appliesTo

> **appliesTo**: (`"word"` \| `"phrase"` \| `"sentence"` \| `"paragraph"` \| `"any"`)[]

Defined in: [index.ts:4149](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4149)

The selection kinds it works on; never empty.

***

### worksWithoutSelection

> **worksWithoutSelection**: `boolean`

Defined in: [index.ts:4151](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4151)

Offered when nothing is selected (Cmd+J at the caret). Default false.

***

### needsProvider

> **needsProvider**: `boolean`

Defined in: [index.ts:4153](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4153)

Needs a configured model provider. Default false.

***

### context

> **context**: (`"paragraph"` \| `"document"` \| `"selection"` \| `"section"` \| `"title"` \| `"frontmatter"`)[]

Defined in: [index.ts:4155](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4155)

The context the kernel assembles for the handler; never empty. Default `['selection']`.

***

### readOnly

> **readOnly**: `boolean`

Defined in: [index.ts:4157](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4157)

Never changes the text by itself; results are for reading. Default false.

***

### canAskModel?

> `optional` **canAskModel?**: `boolean`

Defined in: [index.ts:4164](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4164)

The tool works without a model, but its handler may ask `api.providers` for more when the
writer picks the Result's `more` row. Unlike `needsProvider`, the tool stays available while
AI features are off (the handler's model call is refused then, and the kernel only draws
the `more` row when they are on). Default false.

***

### projectRules?

> `optional` **projectRules?**: `boolean`

Defined in: [index.ts:4172](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4172)

Whether the kernel adds the project's rules files (AGENTS.md and CLAUDE.md, nearest folder
first, for the writer's folders they said yes to) as a system message to every model call this
tool's handler makes through `api.providers`. Default true; set `false` for a tool whose calls
rules make no sense in (for example a pure grammar check). The handler never sees the rules
text; the kernel adds it on the way out. Added in 0.80.0.

***

### pluginContext?

> `optional` **pluginContext?**: `boolean`

Defined in: [index.ts:4178](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4178)

Whether the kernel adds the blocks plugins provide through `contributes.contextProviders` (a
voice, say) to every model call this tool's handler makes. Default true; set `false` for a
tool whose model call returns no prose for the document (a check, a report). Added in 0.84.0.

***

### projectType?

> `optional` **projectType?**: `string` \| `string`[]

Defined in: [index.ts:4189](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L4189)

List this tool (in the `/` list, the palette, and the selection box) only while the open
project's type, or a type it extends, is one of these: a project type ID such as
`jekyll/blog`, or a list of 1 to 8. Without it the tool shows wherever its plugin is on. Same
meaning as `CommandContribution.projectType`. Added in 0.96.0.

#### Example

```ts
// manifest.json: { "id": "notes:rhyme", "name": "Rhymes", "projectType": ["verse/poetry", "verse/lyrics"] }
const tool: Pick<ToolContribution, 'id' | 'projectType'> = { id: 'notes:rhyme', projectType: ['verse/poetry', 'verse/lyrics'] }
```
