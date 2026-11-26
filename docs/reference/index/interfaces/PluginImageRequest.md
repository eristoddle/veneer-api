# Interface: PluginImageRequest

Defined in: [index.ts:6643](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L6643)

What a plugin asks the writer's image provider for (Epic 26).

## Properties

### prompt

> **prompt**: `string`

Defined in: [index.ts:6645](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L6645)

What the image shows.

***

### count?

> `optional` **count?**: `2` \| `4` \| `1` \| `3`

Defined in: [index.ts:6647](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L6647)

How many to make, 1 to 4; 1 when left out.

***

### shape?

> `optional` **shape?**: `"landscape"` \| `"square"` \| `"portrait"`

Defined in: [index.ts:6649](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L6649)

The picture's shape; `landscape` when left out.
