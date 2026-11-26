# Interface: PluginImageRequest

Defined in: [index.ts:6599](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L6599)

What a plugin asks the writer's image provider for (Epic 26).

## Properties

### prompt

> **prompt**: `string`

Defined in: [index.ts:6601](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L6601)

What the image shows.

***

### count?

> `optional` **count?**: `2` \| `4` \| `1` \| `3`

Defined in: [index.ts:6603](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L6603)

How many to make, 1 to 4; 1 when left out.

***

### shape?

> `optional` **shape?**: `"landscape"` \| `"square"` \| `"portrait"`

Defined in: [index.ts:6605](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L6605)

The picture's shape; `landscape` when left out.
