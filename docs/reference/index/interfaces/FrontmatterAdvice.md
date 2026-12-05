# Interface: FrontmatterAdvice

Defined in: [index.ts:3605](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L3605)

One way a document's frontmatter differs from a project type's schema. Advice, never a rule.

## Properties

### key

> **key**: `string`

Defined in: [index.ts:3606](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L3606)

***

### problem

> **problem**: `"missing"` \| `"wrong-type"`

Defined in: [index.ts:3607](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L3607)

***

### message

> **message**: `string`

Defined in: [index.ts:3609](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L3609)

A plain sentence, e.g. `Point of view is missing.`
