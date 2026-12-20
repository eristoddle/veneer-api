# Interface: ClipboardContent

Defined in: [index.ts:8496](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L8496)

What `api.clipboard.write` puts on the clipboard.

## Properties

### text

> **text**: `string`

Defined in: [index.ts:8498](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L8498)

Plain text; always written, and what a paste into a plain editor gets.

***

### html?

> `optional` **html?**: `string`

Defined in: [index.ts:8500](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L8500)

Optional HTML for rich targets; `text` is the fallback for everything else.
