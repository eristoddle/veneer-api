# Function: datePatternProblem()

> **datePatternProblem**(`pattern`): `string` \| `null`

Defined in: [index.ts:1562](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L1562)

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
