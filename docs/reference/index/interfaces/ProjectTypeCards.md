# Interface: ProjectTypeCards

Defined in: [index.ts:3650](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L3650)

How a project type wants Files cards filled (Story 29.4).

## Properties

### slots?

> `optional` **slots?**: [`CardSlots`](CardSlots.md)

Defined in: [index.ts:3652](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L3652)

Which field fills each slot; a slot left out keeps the default (`title`, `description`, `image`, `status`, `tags`).

***

### folders?

> `optional` **folders?**: `string`[]

Defined in: [index.ts:3654](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L3654)

Project-relative folders that start in Cards mode, until the writer switches them.

***

### labelColors?

> `optional` **labelColors?**: `Record`\<`string`, `1` \| `2` \| `3` \| `4` \| `5` \| `6`\>

Defined in: [index.ts:3656](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L3656)

Label text (as written in the front matter) to label color number, 1 to 6.
