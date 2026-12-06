# Interface: SyntaxMatch

Defined in: [index.ts:2301](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L2301)

What a syntax handler is given: the matched text and its capture groups (`''` for an unmatched group).

## Properties

### text

> **text**: `string`

Defined in: [index.ts:2303](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L2303)

The whole match, as written.

***

### groups

> **groups**: `string`[]

Defined in: [index.ts:2305](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L2305)

The capture groups, in order.

***

### theme

> **theme**: `"light"` \| `"dark"`

Defined in: [index.ts:2307](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L2307)

Which Veneer theme is showing.
