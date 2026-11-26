# Interface: SurfaceHeader

Defined in: [index.ts:2971](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L2971)

What the kernel draws at the top of a page or modal surface (`api.surfaces.setHeader`, 0.85.0).
`title` is 1 to 120 characters; `detail` is at most 120. A `switch` has 2 to 4 options and a
`value` that is one of them; `actions` has at most 4 entries, each an icon button when it has
an `icon` (its label is the tooltip), else a small text button. IDs are unique across the
switch and the actions.

## Properties

### title

> **title**: `string`

Defined in: [index.ts:2972](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L2972)

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:2973](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L2973)

***

### switch?

> `optional` **switch?**: `object`

Defined in: [index.ts:2974](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L2974)

#### options

> **options**: `object`[]

#### value

> **value**: `string`

***

### actions?

> `optional` **actions?**: `object`[]

Defined in: [index.ts:2975](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L2975)

#### id

> **id**: `string`

#### label

> **label**: `string`

#### icon?

> `optional` **icon?**: `string`
