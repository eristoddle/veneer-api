# Interface: FrontmatterAdvice

Defined in: [index.ts:3749](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L3749)

One way a document's frontmatter differs from a project type's schema. Advice, never a rule.

## Properties

### key

> **key**: `string`

Defined in: [index.ts:3750](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L3750)

***

### problem

> **problem**: `"missing"` \| `"wrong-type"`

Defined in: [index.ts:3751](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L3751)

***

### message

> **message**: `string`

Defined in: [index.ts:3753](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L3753)

A plain sentence, e.g. `Point of view is missing.`
