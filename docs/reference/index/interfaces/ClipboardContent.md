# Interface: ClipboardContent

Defined in: [index.ts:7986](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L7986)

What `api.clipboard.write` puts on the clipboard.

## Properties

### text

> **text**: `string`

Defined in: [index.ts:7988](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L7988)

Plain text; always written, and what a paste into a plain editor gets.

***

### html?

> `optional` **html?**: `string`

Defined in: [index.ts:7990](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L7990)

Optional HTML for rich targets; `text` is the fallback for everything else.
