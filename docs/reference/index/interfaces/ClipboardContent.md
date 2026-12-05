# Interface: ClipboardContent

Defined in: [index.ts:8009](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L8009)

What `api.clipboard.write` puts on the clipboard.

## Properties

### text

> **text**: `string`

Defined in: [index.ts:8011](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L8011)

Plain text; always written, and what a paste into a plain editor gets.

***

### html?

> `optional` **html?**: `string`

Defined in: [index.ts:8013](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L8013)

Optional HTML for rich targets; `text` is the fallback for everything else.
