# Interface: ProjectTypeCards

Defined in: [index.ts:2513](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2513)

How a project type wants Files cards filled (Story 29.4).

## Properties

### slots?

> `optional` **slots?**: [`CardSlots`](CardSlots.md)

Defined in: [index.ts:2515](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2515)

Which field fills each slot; a slot left out keeps the default (`title`, `description`, `image`, `status`, `tags`).

***

### folders?

> `optional` **folders?**: `string`[]

Defined in: [index.ts:2517](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2517)

Project-relative folders that start in Cards mode, until the writer switches them.

***

### labelColors?

> `optional` **labelColors?**: `Record`\<`string`, `1` \| `2` \| `3` \| `4` \| `5` \| `6`\>

Defined in: [index.ts:2519](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2519)

Label text (as written in the front matter) to label color number, 1 to 6.
