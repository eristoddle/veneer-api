# Interface: CreateFromTemplateOptions

Defined in: [index.ts:1707](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L1707)

Options for `api.workspace.createFromTemplate`.

## Properties

### title?

> `optional` **title?**: `string`

Defined in: [index.ts:1709](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L1709)

Fills `{{title}}`; without it the writer is asked when the template needs one.

***

### date?

> `optional` **date?**: `string`

Defined in: [index.ts:1714](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L1714)

An ISO date (`2026-11-03`) for the pattern's and body's `{{date:FORMAT}}` parts; today when
left out. Added in 0.55.0.

***

### lazy?

> `optional` **lazy?**: `boolean`

Defined in: [index.ts:1721](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L1721)

When no file is at the path, opens a page holding the rendered text and writes nothing: the
file is made on the writer's first change (a typed key, a paste, a Properties edit, a result
applied from the selection box). Closing the page untouched leaves no file, no Files entry,
and no `vault:created` event. Added in 0.55.0.

***

### pattern?

> `optional` **pattern?**: `string`

Defined in: [index.ts:1727](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L1727)

Replaces the template's name pattern for this one call, with the same `{{date:FORMAT}}`
parts and `/` for folders (a plugin that follows the writer's own layout). Must end in
`.md`; rejects `workspace/bad-pattern` otherwise. Added in 0.55.0.

***

### body?

> `optional` **body?**: `string`

Defined in: [index.ts:1732](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L1732)

Replaces the template's body for this one call (up to 100 KB). `{{date:FORMAT}}` and
`{{title}}` in it are still filled. Added in 0.55.0.

***

### folder?

> `optional` **folder?**: `string`

Defined in: [index.ts:1739](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L1739)

Replaces the template's `folder` for this one call: a project-relative folder (`''` is the
project root), made if missing, so a command can put a new scene in the chapter the writer is
in. A path that leaves the project, or has a hidden part, rejects `workspace/bad-pattern`.
Added in 0.64.0.
