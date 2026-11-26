# Interface: DocumentTemplate

Defined in: [index.ts:3406](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L3406)

A document a project type can make (Epic 20). `pattern` is the file name, ending in `.md`, with
`{{date:FORMAT}}` (tokens `YYYY`, `MM`, `DD`, `HH`, `mm`; anything else is literal) and
`{{title}}`, and `{{slug}}` (the title in lowercase, accents folded, other runs of characters as a
single hyphen, at most 80 characters: `Café Notes!` is `cafe-notes`; added in 0.68.0). The same
variables work in `body` and in the frontmatter values.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3408](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L3408)

Unique within the type; a child type's template of the same ID replaces its parent's.

***

### name

> **name**: `string`

Defined in: [index.ts:3409](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L3409)

***

### pattern

> **pattern**: `string`

Defined in: [index.ts:3410](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L3410)

***

### folder?

> `optional` **folder?**: `string`

Defined in: [index.ts:3412](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L3412)

A project-relative folder; created if missing. Default: the project root.

***

### frontmatter?

> `optional` **frontmatter?**: `Record`\<`string`, [`FrontmatterValue`](../type-aliases/FrontmatterValue.md)\>

Defined in: [index.ts:3413](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L3413)

***

### body?

> `optional` **body?**: `string`

Defined in: [index.ts:3415](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L3415)

The text after the frontmatter.
