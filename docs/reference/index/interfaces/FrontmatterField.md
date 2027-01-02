# Interface: FrontmatterField

Defined in: [index.ts:3811](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3811)

One frontmatter field a project type describes. Advisory only: nothing enforces it (AD-13).

## Properties

### key

> **key**: `string`

Defined in: [index.ts:3813](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3813)

The frontmatter key, e.g. `pov`.

***

### type

> **type**: `"number"` \| `"boolean"` \| `"text"` \| `"list"` \| `"date"` \| `"choice"`

Defined in: [index.ts:3814](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3814)

***

### label?

> `optional` **label?**: `string`

Defined in: [index.ts:3816](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3816)

Shown in advice; defaults to the key.

***

### required?

> `optional` **required?**: `boolean`

Defined in: [index.ts:3818](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3818)

A document without it is advised, never blocked.

***

### options?

> `optional` **options?**: `string`[]

Defined in: [index.ts:3820](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3820)

For `choice` (required there): the values the field offers. Epic 20.

***

### default?

> `optional` **default?**: [`FrontmatterValue`](../type-aliases/FrontmatterValue.md)

Defined in: [index.ts:3825](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3825)

The value a document made from one of the type's templates starts with. Only a template
writes it: Properties and opening a file never do. Epic 20.

***

### suggestions?

> `optional` **suggestions?**: `string`[]

Defined in: [index.ts:3831](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L3831)

Values the Properties form offers as the writer types, set by a plugin with
`api.workspace.setFieldSuggestions`. Set only by the host on `projectType()`; a declaration
never carries it. Any value is still accepted. Added in 0.68.0.
