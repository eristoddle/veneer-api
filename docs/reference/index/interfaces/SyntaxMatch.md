# Interface: SyntaxMatch

Defined in: [index.ts:2255](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2255)

What a syntax handler is given: the matched text and its capture groups (`''` for an unmatched group).

## Properties

### text

> **text**: `string`

Defined in: [index.ts:2257](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2257)

The whole match, as written.

***

### groups

> **groups**: `string`[]

Defined in: [index.ts:2259](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2259)

The capture groups, in order.

***

### theme

> **theme**: `"light"` \| `"dark"`

Defined in: [index.ts:2261](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2261)

Which Veneer theme is showing.
