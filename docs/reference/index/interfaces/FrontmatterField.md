# Interface: FrontmatterField

Defined in: [index.ts:3424](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3424)

One frontmatter field a project type describes. Advisory only: nothing enforces it (AD-13).

## Properties

### key

> **key**: `string`

Defined in: [index.ts:3426](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3426)

The frontmatter key, e.g. `pov`.

***

### type

> **type**: `"number"` \| `"boolean"` \| `"text"` \| `"list"` \| `"date"` \| `"choice"`

Defined in: [index.ts:3427](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3427)

***

### label?

> `optional` **label?**: `string`

Defined in: [index.ts:3429](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3429)

Shown in advice; defaults to the key.

***

### required?

> `optional` **required?**: `boolean`

Defined in: [index.ts:3431](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3431)

A document without it is advised, never blocked.

***

### options?

> `optional` **options?**: `string`[]

Defined in: [index.ts:3433](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3433)

For `choice` (required there): the values the field offers. Epic 20.

***

### default?

> `optional` **default?**: [`FrontmatterValue`](../type-aliases/FrontmatterValue.md)

Defined in: [index.ts:3438](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3438)

The value a document made from one of the type's templates starts with. Only a template
writes it: Properties and opening a file never do. Epic 20.

***

### suggestions?

> `optional` **suggestions?**: `string`[]

Defined in: [index.ts:3444](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L3444)

Values the Properties form offers as the writer types, set by a plugin with
`api.workspace.setFieldSuggestions`. Set only by the host on `projectType()`; a declaration
never carries it. Any value is still accepted. Added in 0.68.0.
