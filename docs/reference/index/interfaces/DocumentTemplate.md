# Interface: DocumentTemplate

Defined in: [index.ts:3503](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3503)

A document a project type can make (Epic 20). `pattern` is the file name, ending in `.md`, with
`{{date:FORMAT}}` (tokens `YYYY`, `MM`, `DD`, `HH`, `mm`; anything else is literal) and
`{{title}}`, and `{{slug}}` (the title in lowercase, accents folded, other runs of characters as a
single hyphen, at most 80 characters: `Café Notes!` is `cafe-notes`; added in 0.68.0). The same
variables work in `body` and in the frontmatter values.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3505](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3505)

Unique within the type; a child type's template of the same ID replaces its parent's.

***

### name

> **name**: `string`

Defined in: [index.ts:3506](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3506)

***

### pattern

> **pattern**: `string`

Defined in: [index.ts:3507](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3507)

***

### folder?

> `optional` **folder?**: `string`

Defined in: [index.ts:3509](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3509)

A project-relative folder; created if missing. Default: the project root.

***

### frontmatter?

> `optional` **frontmatter?**: `Record`\<`string`, [`FrontmatterValue`](../type-aliases/FrontmatterValue.md)\>

Defined in: [index.ts:3510](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3510)

***

### body?

> `optional` **body?**: `string`

Defined in: [index.ts:3512](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3512)

The text after the frontmatter.
