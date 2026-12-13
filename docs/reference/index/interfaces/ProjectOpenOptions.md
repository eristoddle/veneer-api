# Interface: ProjectOpenOptions

Defined in: [index.ts:9670](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9670)

Options for `api.projects.open` (0.95.0 adds `file`).

## Properties

### newWindow?

> `optional` **newWindow?**: `boolean`

Defined in: [index.ts:9672](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9672)

Open in a new window; a window that already has the project comes forward instead.

***

### file?

> `optional` **file?**: `string`

Defined in: [index.ts:9674](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9674)

Also open this document of the project (a path as `ProjectSearchHit.path` gives it).
