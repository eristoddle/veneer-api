# Interface: VaultQuery

Defined in: [index.ts:326](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L326)

What `api.vault.query` asks of the project index (Story 9.27). Every given condition must hold.

## Properties

### frontmatter?

> `optional` **frontmatter?**: `Record`\<`string`, [`VaultQueryValue`](../type-aliases/VaultQueryValue.md)\>

Defined in: [index.ts:328](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L328)

Each key must equal the document's frontmatter value, or be in it when that value is a list.

***

### tag?

> `optional` **tag?**: `string`

Defined in: [index.ts:330](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L330)

A tag the document has, from frontmatter `tags` or an inline `#tag`; case-insensitive.

***

### linksTo?

> `optional` **linksTo?**: `string`

Defined in: [index.ts:332](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L332)

Keeps documents whose relative links include exactly this API path (a folder path matches nothing; `backlinks` also matches links into a folder).

***

### linkedFrom?

> `optional` **linkedFrom?**: `string`

Defined in: [index.ts:334](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L334)

Keeps documents that this API path links to.

***

### limit?

> `optional` **limit?**: `number`

Defined in: [index.ts:336](https://github.com/eristoddle/veneer/blob/fae606336595ace8ba206799b110d6d6a08e89d7/packages/api/src/index.ts#L336)

At most this many results; default 200, capped at `MAX_QUERY_RESULTS`.
