# Interface: VaultQueryEntry

Defined in: [index.ts:340](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L340)

One document the index answered with.

## Properties

### path

> **path**: `string`

Defined in: [index.ts:342](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L342)

The document's API path.

***

### frontmatter

> **frontmatter**: `Record`\<`string`, `unknown`\>

Defined in: [index.ts:344](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L344)

Its YAML frontmatter as an object; empty without one.

***

### tags

> **tags**: `string`[]

Defined in: [index.ts:346](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L346)

Its tags, without the `#`.

***

### links

> **links**: `string`[]

Defined in: [index.ts:348](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L348)

The API paths its relative links and images point to, each once.

***

### modified?

> `optional` **modified?**: `number`

Defined in: [index.ts:350](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L350)

When the file was last modified, in milliseconds since the epoch; absent when unknown.
