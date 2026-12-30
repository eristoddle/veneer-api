# Function: countWords()

> **countWords**(`text`): `number`

Defined in: [index.ts:10389](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10389)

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
