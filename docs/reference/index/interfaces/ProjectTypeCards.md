# Interface: ProjectTypeCards

Defined in: [index.ts:3486](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L3486)

How a project type wants Files cards filled (Story 29.4).

## Properties

### slots?

> `optional` **slots?**: [`CardSlots`](CardSlots.md)

Defined in: [index.ts:3488](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L3488)

Which field fills each slot; a slot left out keeps the default (`title`, `description`, `image`, `status`, `tags`).

***

### folders?

> `optional` **folders?**: `string`[]

Defined in: [index.ts:3490](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L3490)

Project-relative folders that start in Cards mode, until the writer switches them.

***

### labelColors?

> `optional` **labelColors?**: `Record`\<`string`, `1` \| `2` \| `3` \| `4` \| `5` \| `6`\>

Defined in: [index.ts:3492](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L3492)

Label text (as written in the front matter) to label color number, 1 to 6.
