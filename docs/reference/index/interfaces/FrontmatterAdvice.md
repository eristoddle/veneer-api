# Interface: FrontmatterAdvice

Defined in: [index.ts:4059](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4059)

One way a document's frontmatter differs from a project type's schema. Advice, never a rule.

## Properties

### key

> **key**: `string`

Defined in: [index.ts:4060](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4060)

***

### problem

> **problem**: `"missing"` \| `"wrong-type"`

Defined in: [index.ts:4061](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4061)

***

### message

> **message**: `string`

Defined in: [index.ts:4063](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L4063)

A plain sentence, e.g. `Point of view is missing.`
