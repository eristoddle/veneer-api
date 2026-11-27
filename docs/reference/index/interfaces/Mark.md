# Interface: Mark

Defined in: index.ts:4499

A range of the open document a plugin marks (Story 9.17). `from` and `to` are character
offsets into the text `api.editor.getText` returns (`\n` endings); `id` is unique within the set.
`id` and `label` are at most 1000 characters each.

## Properties

### id

> **id**: `string`

Defined in: index.ts:4500

***

### from

> **from**: `number`

Defined in: index.ts:4501

***

### to

> **to**: `number`

Defined in: index.ts:4502

***

### kind

> **kind**: [`MarkKind`](../type-aliases/MarkKind.md)

Defined in: index.ts:4503

***

### label?

> `optional` **label?**: `string`

Defined in: index.ts:4505

Shown as a tooltip on the marked text.
