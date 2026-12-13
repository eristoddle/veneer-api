# Interface: ProjectOpenOptions

Defined in: [index.ts:9661](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9661)

Options for `api.projects.open` (0.95.0 adds `file`).

## Properties

### newWindow?

> `optional` **newWindow?**: `boolean`

Defined in: [index.ts:9663](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9663)

Open in a new window; a window that already has the project comes forward instead.

***

### file?

> `optional` **file?**: `string`

Defined in: [index.ts:9665](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9665)

Also open this document of the project (a path as `ProjectSearchHit.path` gives it).
