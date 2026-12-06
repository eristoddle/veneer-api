# Interface: Mark

Defined in: [index.ts:4657](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L4657)

A range of the open document a plugin marks (Story 9.17). `from` and `to` are character
offsets into the text `api.editor.getText` returns (`\n` endings); `id` is unique within the set.
`id` and `label` are at most 1000 characters each.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:4658](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L4658)

***

### from

> **from**: `number`

Defined in: [index.ts:4659](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L4659)

***

### to

> **to**: `number`

Defined in: [index.ts:4660](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L4660)

***

### kind

> **kind**: [`MarkKind`](../type-aliases/MarkKind.md)

Defined in: [index.ts:4661](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L4661)

***

### label?

> `optional` **label?**: `string`

Defined in: [index.ts:4663](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L4663)

Shown as a tooltip on the marked text.
