# Interface: FrontmatterAdvice

Defined in: [index.ts:3700](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L3700)

One way a document's frontmatter differs from a project type's schema. Advice, never a rule.

## Properties

### key

> **key**: `string`

Defined in: [index.ts:3701](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L3701)

***

### problem

> **problem**: `"missing"` \| `"wrong-type"`

Defined in: [index.ts:3702](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L3702)

***

### message

> **message**: `string`

Defined in: [index.ts:3704](https://github.com/eristoddle/veneer/blob/99919109a52a5082e950b10cb201421faaf8e64b/packages/api/src/index.ts#L3704)

A plain sentence, e.g. `Point of view is missing.`
