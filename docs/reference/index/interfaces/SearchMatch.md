# Interface: SearchMatch

Defined in: [index.ts:295](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L295)

One project-search hit (FR-59, Story 2.10). `from`/`to` are offsets into the document's text
as the editor holds it (`\n` line endings, no BOM), ready for `workspace.open`'s `select`.
`line` is one-based. `snippet` is the hit's line, shortened around the hit (with `…` where
cut) and stripped of leading whitespace; `marks` are the hit's offsets within `snippet`.

## Properties

### from

> **from**: `number`

Defined in: [index.ts:296](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L296)

***

### to

> **to**: `number`

Defined in: [index.ts:297](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L297)

***

### line

> **line**: `number`

Defined in: [index.ts:298](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L298)

***

### snippet

> **snippet**: `string`

Defined in: [index.ts:299](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L299)

***

### marks

> **marks**: \[`number`, `number`\][]

Defined in: [index.ts:300](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L300)
