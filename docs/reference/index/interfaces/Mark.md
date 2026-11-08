# Interface: Mark

Defined in: [index.ts:3238](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L3238)

A range of the open document a plugin marks (Story 9.17). `from` and `to` are character
offsets into the text `api.editor.getText` returns (`\n` endings); `id` is unique within the set.
`id` and `label` are at most 1000 characters each.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:3239](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L3239)

***

### from

> **from**: `number`

Defined in: [index.ts:3240](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L3240)

***

### to

> **to**: `number`

Defined in: [index.ts:3241](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L3241)

***

### kind

> **kind**: [`MarkKind`](../type-aliases/MarkKind.md)

Defined in: [index.ts:3242](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L3242)

***

### label?

> `optional` **label?**: `string`

Defined in: [index.ts:3244](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L3244)

Shown as a tooltip on the marked text.
