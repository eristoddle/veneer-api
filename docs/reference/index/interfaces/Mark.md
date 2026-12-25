# Interface: Mark

Defined in: [index.ts:4878](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4878)

A range of the open document a plugin marks (Story 9.17). `from` and `to` are character
offsets into the text `api.editor.getText` returns (`\n` endings); `id` is unique within the set.
`id` and `label` are at most 1000 characters each.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:4879](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4879)

***

### from

> **from**: `number`

Defined in: [index.ts:4880](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4880)

***

### to

> **to**: `number`

Defined in: [index.ts:4881](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4881)

***

### kind

> **kind**: [`MarkKind`](../type-aliases/MarkKind.md)

Defined in: [index.ts:4882](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4882)

***

### label?

> `optional` **label?**: `string`

Defined in: [index.ts:4884](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4884)

Shown as a tooltip on the marked text.

***

### removed?

> `optional` **removed?**: `string`

Defined in: [index.ts:4892](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4892)

Text that is no longer in the document, drawn at this spot as a struck-through inline widget in
the theme's removed color (0.109.0). A mark with `removed` is a point: `to` equals `from`. The
widget is not part of the text: the cursor steps over it, copying leaves it out, and it never
enters the file or the undo history. At most `MAX_REMOVED_LENGTH` characters are drawn (the
rest shows as "...N more words", the whole text in the tooltip).

***

### strong?

> `optional` **strong?**: `boolean`

Defined in: [index.ts:4905](https://github.com/eristoddle/veneer/blob/eda187db598e1daebce509a56621e66c8fdb0ff3/packages/api/src/index.ts#L4905)

Draws this mark stronger than the others (0.110.0): the same kind's color, deeper, with a
heavier underline, for the one passage that is chosen among several. Only its look changes, so
setting the set again with a different mark strong moves nothing.

#### Example

```ts
const marks = [
  { id: 'n1', from: 0, to: 12, kind: 'note' as const, strong: true },
  { id: 'n2', from: 40, to: 52, kind: 'note' as const }
]
api.editor.setMarks('my-plugin:notes', marks)
```
