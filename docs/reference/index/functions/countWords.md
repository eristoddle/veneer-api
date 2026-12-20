# Function: countWords()

> **countWords**(`text`): `number`

Defined in: [index.ts:10228](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L10228)

The words in `text`: a run of non-whitespace that holds a letter or a digit, so a bare `-`,
`#`, `>`, or `---` is not one, and markup around a word (`**bold**`, `[link](u)`) does not
split it. This is the single word rule; every count in Veneer comes from it. Pass text without
front matter (`textStats` skips front matter itself).

## Parameters

### text

`string`

## Returns

`number`

## Example

```ts
console.log(countWords('# Title\n\nSome **bold** words.')) // 5
```
