# Function: countWords()

> **countWords**(`text`): `number`

Defined in: [index.ts:9759](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9759)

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
