# Interface: FrontmatterSplit

Defined in: [index.ts:413](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L413)

A document cut where the editor hides its frontmatter (Story 9.19).

## Properties

### frontmatter

> **frontmatter**: `string`

Defined in: [index.ts:415](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L415)

The whole leading block, `---` through the closing `---` or `...` line and its newline; `''` when there is none.

***

### yaml

> **yaml**: `string`

Defined in: [index.ts:417](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L417)

The lines between the fences (the YAML itself), without the fences.

***

### body

> **body**: `string`

Defined in: [index.ts:419](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L419)

Everything after the block. `frontmatter + body` is always the original text.
