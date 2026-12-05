# Type Alias: SyntaxRenderer

> **SyntaxRenderer** = (`match`, `signal`) => [`SyntaxView`](SyntaxView.md) \| `Promise`\<[`SyntaxView`](SyntaxView.md)\>

Defined in: [index.ts:2278](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L2278)

A handler that draws a rendered syntax match. A throw or a timeout leaves the styled text.

## Parameters

### match

[`SyntaxMatch`](../interfaces/SyntaxMatch.md)

### signal

`AbortSignal`

## Returns

[`SyntaxView`](SyntaxView.md) \| `Promise`\<[`SyntaxView`](SyntaxView.md)\>
