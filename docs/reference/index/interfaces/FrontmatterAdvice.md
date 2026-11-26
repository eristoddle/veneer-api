# Interface: FrontmatterAdvice

Defined in: [index.ts:3536](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L3536)

One way a document's frontmatter differs from a project type's schema. Advice, never a rule.

## Properties

### key

> **key**: `string`

Defined in: [index.ts:3537](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L3537)

***

### problem

> **problem**: `"missing"` \| `"wrong-type"`

Defined in: [index.ts:3538](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L3538)

***

### message

> **message**: `string`

Defined in: [index.ts:3540](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L3540)

A plain sentence, e.g. `Point of view is missing.`
