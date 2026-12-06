# Function: countWords()

> **countWords**(`text`): `number`

Defined in: [index.ts:9875](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L9875)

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
