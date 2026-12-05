# Interface: ProjectOpenOptions

Defined in: [index.ts:9434](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L9434)

Options for `api.projects.open` (0.95.0 adds `file`).

## Properties

### newWindow?

> `optional` **newWindow?**: `boolean`

Defined in: [index.ts:9436](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L9436)

Open in a new window; a window that already has the project comes forward instead.

***

### file?

> `optional` **file?**: `string`

Defined in: [index.ts:9438](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L9438)

Also open this document of the project (a path as `ProjectSearchHit.path` gives it).
