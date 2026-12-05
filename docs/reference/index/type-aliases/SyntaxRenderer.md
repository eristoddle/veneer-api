# Type Alias: SyntaxRenderer

> **SyntaxRenderer** = (`match`, `signal`) => [`SyntaxView`](SyntaxView.md) \| `Promise`\<[`SyntaxView`](SyntaxView.md)\>

Defined in: [index.ts:2278](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L2278)

A handler that draws a rendered syntax match. A throw or a timeout leaves the styled text.

## Parameters

### match

[`SyntaxMatch`](../interfaces/SyntaxMatch.md)

### signal

`AbortSignal`

## Returns

[`SyntaxView`](SyntaxView.md) \| `Promise`\<[`SyntaxView`](SyntaxView.md)\>
