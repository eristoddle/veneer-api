# Interface: TextStats

Defined in: [index.ts:10406](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10406)

The numbers `textStats` reads from a text.

## Properties

### words

> **words**: `number`

Defined in: [index.ts:10408](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10408)

Words (`countWords`), front matter left out.

***

### characters

> **characters**: `number`

Defined in: [index.ts:10410](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10410)

Characters of the text after front matter, spaces and line breaks included.

***

### charactersNoSpaces

> **charactersNoSpaces**: `number`

Defined in: [index.ts:10412](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10412)

Characters of the text after front matter, whitespace left out.

***

### sentences

> **sentences**: `number`

Defined in: [index.ts:10414](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10414)

Sentences in prose, headings, and list items; code blocks are left out.

***

### paragraphs

> **paragraphs**: `number`

Defined in: [index.ts:10416](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10416)

Paragraphs: blocks of prose between blank lines (headings, lists, and code are not).

***

### averageSentenceWords

> **averageSentenceWords**: `number`

Defined in: [index.ts:10418](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10418)

Words in a sentence on average, to one decimal place; 0 when there are no sentences.

***

### longestSentence

> **longestSentence**: [`LongestSentence`](LongestSentence.md) \| `null`

Defined in: [index.ts:10420](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L10420)

The longest sentence, or null when there are no sentences. Offsets are in the given text.
