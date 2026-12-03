# Interface: ProjectTypeCards

Defined in: [index.ts:3555](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L3555)

How a project type wants Files cards filled (Story 29.4).

## Properties

### slots?

> `optional` **slots?**: [`CardSlots`](CardSlots.md)

Defined in: [index.ts:3557](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L3557)

Which field fills each slot; a slot left out keeps the default (`title`, `description`, `image`, `status`, `tags`).

***

### folders?

> `optional` **folders?**: `string`[]

Defined in: [index.ts:3559](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L3559)

Project-relative folders that start in Cards mode, until the writer switches them.

***

### labelColors?

> `optional` **labelColors?**: `Record`\<`string`, `1` \| `2` \| `3` \| `4` \| `5` \| `6`\>

Defined in: [index.ts:3561](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L3561)

Label text (as written in the front matter) to label color number, 1 to 6.
