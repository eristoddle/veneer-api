# Interface: PluginImageRequest

Defined in: [index.ts:6941](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6941)

What a plugin asks the writer's image provider for (Epic 26).

## Properties

### prompt

> **prompt**: `string`

Defined in: [index.ts:6943](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6943)

What the image shows.

***

### count?

> `optional` **count?**: `2` \| `1` \| `3` \| `4`

Defined in: [index.ts:6945](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6945)

How many to make, 1 to 4; 1 when left out.

***

### shape?

> `optional` **shape?**: `"landscape"` \| `"square"` \| `"portrait"`

Defined in: [index.ts:6947](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L6947)

The picture's shape; `landscape` when left out.
