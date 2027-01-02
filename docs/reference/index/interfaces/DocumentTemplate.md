# Interface: DocumentTemplate

Defined in: [index.ts:3844](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3844)

A document a project type can make (Epic 20). `pattern` is the file name, ending in `.md`, with
`{{date:FORMAT}}` (tokens `YYYY`, `MM`, `DD`, `HH`, `mm`; anything else is literal) and
`{{title}}`, and `{{slug}}` (the title in lowercase, accents folded, other runs of characters as a
single hyphen, at most 80 characters: `Café Notes!` is `cafe-notes`; added in 0.68.0). The same
variables work in `body` and in the frontmatter values.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3846](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3846)

Unique within the type; a child type's template of the same ID replaces its parent's.

***

### name

> **name**: `string`

Defined in: [index.ts:3847](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3847)

***

### pattern

> **pattern**: `string`

Defined in: [index.ts:3848](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3848)

***

### folder?

> `optional` **folder?**: `string`

Defined in: [index.ts:3850](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3850)

A project-relative folder; created if missing. Default: the project root.

***

### frontmatter?

> `optional` **frontmatter?**: `Record`\<`string`, [`FrontmatterValue`](../type-aliases/FrontmatterValue.md)\>

Defined in: [index.ts:3851](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3851)

***

### body?

> `optional` **body?**: `string`

Defined in: [index.ts:3853](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3853)

The text after the frontmatter.
