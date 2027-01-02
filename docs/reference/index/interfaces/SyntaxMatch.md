# Interface: SyntaxMatch

Defined in: [index.ts:2516](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2516)

What a syntax handler is given: the matched text and its capture groups (`''` for an unmatched group).

## Properties

### text

> **text**: `string`

Defined in: [index.ts:2518](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2518)

The whole match, as written.

***

### groups

> **groups**: `string`[]

Defined in: [index.ts:2520](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2520)

The capture groups, in order.

***

### theme

> **theme**: `"light"` \| `"dark"`

Defined in: [index.ts:2522](https://github.com/eristoddle/veneer/blob/6a62900ef85e6fa11e12e70f8f86d79c148feb23/packages/api/src/index.ts#L2522)

Which Veneer theme is showing.
