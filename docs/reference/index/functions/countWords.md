# Function: countWords()

> **countWords**(`text`): `number`

Defined in: [index.ts:9913](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L9913)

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
