# Interface: FrontmatterAdvice

Defined in: [index.ts:2556](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2556)

One way a document's frontmatter differs from a project type's schema. Advice, never a rule.

## Properties

### key

> **key**: `string`

Defined in: [index.ts:2557](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2557)

***

### problem

> **problem**: `"missing"` \| `"wrong-type"`

Defined in: [index.ts:2558](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2558)

***

### message

> **message**: `string`

Defined in: [index.ts:2560](https://github.com/eristoddle/veneer/blob/31f1846a69ee4cc41d08aaffa7c4407318610262/packages/api/src/index.ts#L2560)

A plain sentence, e.g. `Point of view is missing.`
