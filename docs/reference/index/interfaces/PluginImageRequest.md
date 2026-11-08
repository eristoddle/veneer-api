# Interface: PluginImageRequest

Defined in: [index.ts:4463](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4463)

What a plugin asks the writer's image provider for (Epic 26).

## Properties

### prompt

> **prompt**: `string`

Defined in: [index.ts:4465](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4465)

What the image shows.

***

### count?

> `optional` **count?**: `2` \| `4` \| `1` \| `3`

Defined in: [index.ts:4467](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4467)

How many to make, 1 to 4; 1 when left out.

***

### shape?

> `optional` **shape?**: `"landscape"` \| `"square"` \| `"portrait"`

Defined in: [index.ts:4469](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L4469)

The picture's shape; `landscape` when left out.
