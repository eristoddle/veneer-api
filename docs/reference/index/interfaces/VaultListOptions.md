# Interface: VaultListOptions

Defined in: [index.ts:171](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L171)

Options of `api.vault.list` (Story 60.4, 0.76.0). With none, the list is what it always was.

## Example

```ts
const options: VaultListOptions = { extensions: ['fountain', 'docx'] }
```

## Properties

### extensions?

> `optional` **extensions?**: `string`[]

Defined in: [index.ts:177](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L177)

File kinds to list besides markdown and images: lowercase extensions without a dot (up to
64). A plugin-declared document type comes back as `file`, any other kind as `image` (a file
the panel shows and does not open).

***

### all?

> `optional` **all?**: `boolean`

Defined in: [index.ts:179](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L179)

True to list every file (dot-entries, symlinks, and `node_modules` folders still skipped).
