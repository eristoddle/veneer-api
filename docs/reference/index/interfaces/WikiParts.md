# Interface: WikiParts

Defined in: [index.ts:427](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L427)

The pieces of a wikilink (`[[note#Heading|shown text]]`) as `parseWikiInner` reads them.
`target` is the note name or path as written, trimmed (empty for a same-document
`[[#Heading]]`); `heading` and `alias` are null when absent.

## Properties

### target

> **target**: `string`

Defined in: [index.ts:428](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L428)

***

### heading

> **heading**: `string` \| `null`

Defined in: [index.ts:429](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L429)

***

### alias

> **alias**: `string` \| `null`

Defined in: [index.ts:430](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L430)
