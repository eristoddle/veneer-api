# Interface: ProjectOpenOptions

Defined in: [index.ts:9503](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L9503)

Options for `api.projects.open` (0.95.0 adds `file`).

## Properties

### newWindow?

> `optional` **newWindow?**: `boolean`

Defined in: [index.ts:9505](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L9505)

Open in a new window; a window that already has the project comes forward instead.

***

### file?

> `optional` **file?**: `string`

Defined in: [index.ts:9507](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L9507)

Also open this document of the project (a path as `ProjectSearchHit.path` gives it).
