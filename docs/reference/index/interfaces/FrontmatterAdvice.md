# Interface: FrontmatterAdvice

Defined in: [index.ts:3492](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L3492)

One way a document's frontmatter differs from a project type's schema. Advice, never a rule.

## Properties

### key

> **key**: `string`

Defined in: [index.ts:3493](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L3493)

***

### problem

> **problem**: `"missing"` \| `"wrong-type"`

Defined in: [index.ts:3494](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L3494)

***

### message

> **message**: `string`

Defined in: [index.ts:3496](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L3496)

A plain sentence, e.g. `Point of view is missing.`
