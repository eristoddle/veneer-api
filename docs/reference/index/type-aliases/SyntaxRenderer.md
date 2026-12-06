# Type Alias: SyntaxRenderer

> **SyntaxRenderer** = (`match`, `signal`) => [`SyntaxView`](SyntaxView.md) \| `Promise`\<[`SyntaxView`](SyntaxView.md)\>

Defined in: [index.ts:2324](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L2324)

A handler that draws a rendered syntax match. A throw or a timeout leaves the styled text.

## Parameters

### match

[`SyntaxMatch`](../interfaces/SyntaxMatch.md)

### signal

`AbortSignal`

## Returns

[`SyntaxView`](SyntaxView.md) \| `Promise`\<[`SyntaxView`](SyntaxView.md)\>
