# Interface: WikiParts

Defined in: [index.ts:427](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L427)

The pieces of a wikilink (`[[note#Heading|shown text]]`) as `parseWikiInner` reads them.
`target` is the note name or path as written, trimmed (empty for a same-document
`[[#Heading]]`); `heading` and `alias` are null when absent.

## Properties

### target

> **target**: `string`

Defined in: [index.ts:428](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L428)

***

### heading

> **heading**: `string` \| `null`

Defined in: [index.ts:429](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L429)

***

### alias

> **alias**: `string` \| `null`

Defined in: [index.ts:430](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L430)
