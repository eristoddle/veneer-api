# Interface: SurfaceHeader

Defined in: [index.ts:3166](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3166)

What the kernel draws at the top of a page or modal surface (`api.surfaces.setHeader`, 0.85.0).
`title` is 1 to 120 characters; `detail` is at most 120. A `switch` has 2 to 4 options and a
`value` that is one of them; `actions` has at most 4 entries, each an icon button when it has
an `icon` (its label is the tooltip), else a small text button. IDs are unique across the
switch and the actions.

## Properties

### title

> **title**: `string`

Defined in: [index.ts:3167](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3167)

***

### detail?

> `optional` **detail?**: `string`

Defined in: [index.ts:3168](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3168)

***

### switch?

> `optional` **switch?**: `object`

Defined in: [index.ts:3169](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3169)

#### options

> **options**: `object`[]

#### value

> **value**: `string`

***

### actions?

> `optional` **actions?**: `object`[]

Defined in: [index.ts:3170](https://github.com/eristoddle/veneer/blob/d41cd84418a114993a9d6521de14edb8b13f6f66/packages/api/src/index.ts#L3170)

#### id

> **id**: `string`

#### label

> **label**: `string`

#### icon?

> `optional` **icon?**: `string`
