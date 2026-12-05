# Interface: ToolContribution

Defined in: [index.ts:4094](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4094)

A selection-box tool (FR-23, AD-5, AD-10). `id` is `<pluginId>:<name>`. Everything here comes
from the manifest; a handler attaches by ID with `api.tools.handle`.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:4095](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4095)

***

### name

> **name**: `string`

Defined in: [index.ts:4096](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4096)

***

### description

> **description**: `string`

Defined in: [index.ts:4097](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4097)

***

### keywords?

> `optional` **keywords?**: `string`[]

Defined in: [index.ts:4099](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4099)

Extra words the palette and the `/` list match as if they were in the name (Story 18.4).

***

### appliesTo

> **appliesTo**: (`"word"` \| `"phrase"` \| `"sentence"` \| `"paragraph"` \| `"any"`)[]

Defined in: [index.ts:4101](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4101)

The selection kinds it works on; never empty.

***

### worksWithoutSelection

> **worksWithoutSelection**: `boolean`

Defined in: [index.ts:4103](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4103)

Offered when nothing is selected (Cmd+J at the caret). Default false.

***

### needsProvider

> **needsProvider**: `boolean`

Defined in: [index.ts:4105](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4105)

Needs a configured model provider. Default false.

***

### context

> **context**: (`"paragraph"` \| `"document"` \| `"selection"` \| `"section"` \| `"title"` \| `"frontmatter"`)[]

Defined in: [index.ts:4107](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4107)

The context the kernel assembles for the handler; never empty. Default `['selection']`.

***

### readOnly

> **readOnly**: `boolean`

Defined in: [index.ts:4109](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4109)

Never changes the text by itself; results are for reading. Default false.

***

### canAskModel?

> `optional` **canAskModel?**: `boolean`

Defined in: [index.ts:4116](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4116)

The tool works without a model, but its handler may ask `api.providers` for more when the
writer picks the Result's `more` row. Unlike `needsProvider`, the tool stays available while
AI features are off (the handler's model call is refused then, and the kernel only draws
the `more` row when they are on). Default false.

***

### projectRules?

> `optional` **projectRules?**: `boolean`

Defined in: [index.ts:4124](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4124)

Whether the kernel adds the project's rules files (AGENTS.md and CLAUDE.md, nearest folder
first, for the writer's folders they said yes to) as a system message to every model call this
tool's handler makes through `api.providers`. Default true; set `false` for a tool whose calls
rules make no sense in (for example a pure grammar check). The handler never sees the rules
text; the kernel adds it on the way out. Added in 0.80.0.

***

### pluginContext?

> `optional` **pluginContext?**: `boolean`

Defined in: [index.ts:4130](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4130)

Whether the kernel adds the blocks plugins provide through `contributes.contextProviders` (a
voice, say) to every model call this tool's handler makes. Default true; set `false` for a
tool whose model call returns no prose for the document (a check, a report). Added in 0.84.0.

***

### projectType?

> `optional` **projectType?**: `string` \| `string`[]

Defined in: [index.ts:4141](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L4141)

List this tool (in the `/` list, the palette, and the selection box) only while the open
project's type, or a type it extends, is one of these: a project type ID such as
`jekyll/blog`, or a list of 1 to 8. Without it the tool shows wherever its plugin is on. Same
meaning as `CommandContribution.projectType`. Added in 0.96.0.

#### Example

```ts
// manifest.json: { "id": "notes:rhyme", "name": "Rhymes", "projectType": ["verse/poetry", "verse/lyrics"] }
const tool: Pick<ToolContribution, 'id' | 'projectType'> = { id: 'notes:rhyme', projectType: ['verse/poetry', 'verse/lyrics'] }
```
