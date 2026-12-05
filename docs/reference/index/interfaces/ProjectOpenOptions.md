# Interface: ProjectOpenOptions

Defined in: [index.ts:9457](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L9457)

Options for `api.projects.open` (0.95.0 adds `file`).

## Properties

### newWindow?

> `optional` **newWindow?**: `boolean`

Defined in: [index.ts:9459](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L9459)

Open in a new window; a window that already has the project comes forward instead.

***

### file?

> `optional` **file?**: `string`

Defined in: [index.ts:9461](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L9461)

Also open this document of the project (a path as `ProjectSearchHit.path` gives it).
