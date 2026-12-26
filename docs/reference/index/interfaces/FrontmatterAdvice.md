# Interface: FrontmatterAdvice

Defined in: [index.ts:4058](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L4058)

One way a document's frontmatter differs from a project type's schema. Advice, never a rule.

## Properties

### key

> **key**: `string`

Defined in: [index.ts:4059](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L4059)

***

### problem

> **problem**: `"missing"` \| `"wrong-type"`

Defined in: [index.ts:4060](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L4060)

***

### message

> **message**: `string`

Defined in: [index.ts:4062](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L4062)

A plain sentence, e.g. `Point of view is missing.`
