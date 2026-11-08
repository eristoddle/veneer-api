# Interface: FrontmatterField

Defined in: [index.ts:2385](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2385)

One frontmatter field a project type describes. Advisory only: nothing enforces it (AD-13).

## Properties

### key

> **key**: `string`

Defined in: [index.ts:2387](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2387)

The frontmatter key, e.g. `pov`.

***

### type

> **type**: `"number"` \| `"boolean"` \| `"text"` \| `"list"` \| `"date"` \| `"choice"`

Defined in: [index.ts:2388](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2388)

***

### label?

> `optional` **label?**: `string`

Defined in: [index.ts:2390](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2390)

Shown in advice; defaults to the key.

***

### required?

> `optional` **required?**: `boolean`

Defined in: [index.ts:2392](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2392)

A document without it is advised, never blocked.

***

### options?

> `optional` **options?**: `string`[]

Defined in: [index.ts:2394](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2394)

For `choice` (required there): the values the field offers. Epic 20.

***

### default?

> `optional` **default?**: [`FrontmatterValue`](../type-aliases/FrontmatterValue.md)

Defined in: [index.ts:2399](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2399)

The value a document made from one of the type's templates starts with. Only a template
writes it: Properties and opening a file never do. Epic 20.
