# Function: textStats()

> **textStats**(`text`): [`TextStats`](../interfaces/TextStats.md)

Defined in: [index.ts:10527](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10527)

The numbers of a text: words, characters, sentences, paragraphs, the average sentence, and the
longest sentence with its place, so a panel can jump to it. YAML front matter is skipped, and
code blocks are left out of sentences and paragraphs. Sentences end at `.`, `!`, `?`, or `...`
followed by a space (so "Dr. Smith", "e.g. this", initials, and "wait... then" do not split),
and a heading or list item is a sentence of its own. The word total is `countWords` on the
whole body, so it always agrees with every other count. Pure and fast; it never throws.

## Parameters

### text

`string`

## Returns

[`TextStats`](../interfaces/TextStats.md)

## Example

```ts
const stats = textStats('---\ntitle: T\n---\nDr. Smith left. She stayed here too.\n')
console.log(stats.words, stats.sentences) // 7 2
```
