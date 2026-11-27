# Interface: PluginImageRequest

Defined in: index.ts:6911

What a plugin asks the writer's image provider for (Epic 26).

## Properties

### prompt

> **prompt**: `string`

Defined in: index.ts:6913

What the image shows.

***

### count?

> `optional` **count?**: `2` \| `1` \| `3` \| `4`

Defined in: index.ts:6915

How many to make, 1 to 4; 1 when left out.

***

### shape?

> `optional` **shape?**: `"landscape"` \| `"square"` \| `"portrait"`

Defined in: index.ts:6917

The picture's shape; `landscape` when left out.
