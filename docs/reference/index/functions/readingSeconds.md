# Function: readingSeconds()

> **readingSeconds**(`words`, `wpm?`): `number`

Defined in: [index.ts:10076](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L10076)

Seconds to read `words` silently. The default, 238 words a minute, is the average adult
silent reading rate of non-fiction in Brysbaert's 2019 meta-analysis of 190 studies. A speed
that is not a positive number falls back to the default. Whole seconds.

## Parameters

### words

`number`

### wpm?

`number` = `238`

## Returns

`number`

## Example

```ts
console.log(readingSeconds(2380)) // 600
```
