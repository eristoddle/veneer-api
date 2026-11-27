# Interface: ClipboardContent

Defined in: index.ts:7668

What `api.clipboard.write` puts on the clipboard.

## Properties

### text

> **text**: `string`

Defined in: index.ts:7670

Plain text; always written, and what a paste into a plain editor gets.

***

### html?

> `optional` **html?**: `string`

Defined in: index.ts:7672

Optional HTML for rich targets; `text` is the fallback for everything else.
