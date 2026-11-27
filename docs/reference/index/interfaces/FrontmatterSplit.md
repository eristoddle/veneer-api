# Interface: FrontmatterSplit

Defined in: index.ts:413

A document cut where the editor hides its frontmatter (Story 9.19).

## Properties

### frontmatter

> **frontmatter**: `string`

Defined in: index.ts:415

The whole leading block, `---` through the closing `---` or `...` line and its newline; `''` when there is none.

***

### yaml

> **yaml**: `string`

Defined in: index.ts:417

The lines between the fences (the YAML itself), without the fences.

***

### body

> **body**: `string`

Defined in: index.ts:419

Everything after the block. `frontmatter + body` is always the original text.
