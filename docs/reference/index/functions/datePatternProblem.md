# Function: datePatternProblem()

> **datePatternProblem**(`pattern`): `string` \| `null`

Defined in: [index.ts:1562](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L1562)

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
