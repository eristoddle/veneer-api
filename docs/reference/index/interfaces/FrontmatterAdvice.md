# Interface: FrontmatterAdvice

Defined in: [index.ts:3813](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L3813)

One way a document's frontmatter differs from a project type's schema. Advice, never a rule.

## Properties

### key

> **key**: `string`

Defined in: [index.ts:3814](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L3814)

***

### problem

> **problem**: `"missing"` \| `"wrong-type"`

Defined in: [index.ts:3815](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L3815)

***

### message

> **message**: `string`

Defined in: [index.ts:3817](https://github.com/eristoddle/veneer/blob/0389e4afce2718c345f93c7ecf099f3608032e30/packages/api/src/index.ts#L3817)

A plain sentence, e.g. `Point of view is missing.`
