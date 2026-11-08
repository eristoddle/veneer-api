# Interface: DocumentTemplate

Defined in: [index.ts:2410](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2410)

A document a project type can make (Epic 20). `pattern` is the file name, ending in `.md`, with
`{{date:FORMAT}}` (tokens `YYYY`, `MM`, `DD`, `HH`, `mm`; anything else is literal) and
`{{title}}`. The same two variables work in `body` and in the frontmatter values.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:2412](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2412)

Unique within the type; a child type's template of the same ID replaces its parent's.

***

### name

> **name**: `string`

Defined in: [index.ts:2413](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2413)

***

### pattern

> **pattern**: `string`

Defined in: [index.ts:2414](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2414)

***

### folder?

> `optional` **folder?**: `string`

Defined in: [index.ts:2416](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2416)

A project-relative folder; created if missing. Default: the project root.

***

### frontmatter?

> `optional` **frontmatter?**: `Record`\<`string`, [`FrontmatterValue`](../type-aliases/FrontmatterValue.md)\>

Defined in: [index.ts:2417](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2417)

***

### body?

> `optional` **body?**: `string`

Defined in: [index.ts:2419](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2419)

The text after the frontmatter.
