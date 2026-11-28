# Function: datePatternProblem()

> **datePatternProblem**(`pattern`): `string` \| `null`

Defined in: [index.ts:1562](https://github.com/eristoddle/veneer/blob/058f75cca8ca9435ba2615f5a23659d965a67a2b/packages/api/src/index.ts#L1562)

Why `pattern` (a path pattern holding `{{date:FORMAT}}` parts) can't be used, in a sentence
naming the token, or null when it can: a letter that is not a `formatDatePattern` token, or
`{{title}}`, which names no date. Added in 0.55.0.

## Parameters

### pattern

`string`

## Returns

`string` \| `null`

## Example

```ts
const problem = datePatternProblem('{{date:YYYY-MM-DD HH:ss}}.md')
console.log(problem) // 'The date token "ss" is not supported.'
```
