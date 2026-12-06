# Interface: TextStats

Defined in: [index.ts:9776](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9776)

The numbers `textStats` reads from a text.

## Properties

### words

> **words**: `number`

Defined in: [index.ts:9778](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9778)

Words (`countWords`), front matter left out.

***

### characters

> **characters**: `number`

Defined in: [index.ts:9780](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9780)

Characters of the text after front matter, spaces and line breaks included.

***

### charactersNoSpaces

> **charactersNoSpaces**: `number`

Defined in: [index.ts:9782](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9782)

Characters of the text after front matter, whitespace left out.

***

### sentences

> **sentences**: `number`

Defined in: [index.ts:9784](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9784)

Sentences in prose, headings, and list items; code blocks are left out.

***

### paragraphs

> **paragraphs**: `number`

Defined in: [index.ts:9786](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9786)

Paragraphs: blocks of prose between blank lines (headings, lists, and code are not).

***

### averageSentenceWords

> **averageSentenceWords**: `number`

Defined in: [index.ts:9788](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9788)

Words in a sentence on average, to one decimal place; 0 when there are no sentences.

***

### longestSentence

> **longestSentence**: [`LongestSentence`](LongestSentence.md) \| `null`

Defined in: [index.ts:9790](https://github.com/eristoddle/veneer/blob/e29c31944ed9f705da9460eddb60055c7e58b988/packages/api/src/index.ts#L9790)

The longest sentence, or null when there are no sentences. Offsets are in the given text.
