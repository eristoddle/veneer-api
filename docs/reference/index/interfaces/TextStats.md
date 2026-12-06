# Interface: TextStats

Defined in: [index.ts:9892](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L9892)

The numbers `textStats` reads from a text.

## Properties

### words

> **words**: `number`

Defined in: [index.ts:9894](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L9894)

Words (`countWords`), front matter left out.

***

### characters

> **characters**: `number`

Defined in: [index.ts:9896](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L9896)

Characters of the text after front matter, spaces and line breaks included.

***

### charactersNoSpaces

> **charactersNoSpaces**: `number`

Defined in: [index.ts:9898](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L9898)

Characters of the text after front matter, whitespace left out.

***

### sentences

> **sentences**: `number`

Defined in: [index.ts:9900](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L9900)

Sentences in prose, headings, and list items; code blocks are left out.

***

### paragraphs

> **paragraphs**: `number`

Defined in: [index.ts:9902](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L9902)

Paragraphs: blocks of prose between blank lines (headings, lists, and code are not).

***

### averageSentenceWords

> **averageSentenceWords**: `number`

Defined in: [index.ts:9904](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L9904)

Words in a sentence on average, to one decimal place; 0 when there are no sentences.

***

### longestSentence

> **longestSentence**: [`LongestSentence`](LongestSentence.md) \| `null`

Defined in: [index.ts:9906](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L9906)

The longest sentence, or null when there are no sentences. Offsets are in the given text.
