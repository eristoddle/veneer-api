# Interface: TextStats

Defined in: [index.ts:9921](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9921)

The numbers `textStats` reads from a text.

## Properties

### words

> **words**: `number`

Defined in: [index.ts:9923](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9923)

Words (`countWords`), front matter left out.

***

### characters

> **characters**: `number`

Defined in: [index.ts:9925](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9925)

Characters of the text after front matter, spaces and line breaks included.

***

### charactersNoSpaces

> **charactersNoSpaces**: `number`

Defined in: [index.ts:9927](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9927)

Characters of the text after front matter, whitespace left out.

***

### sentences

> **sentences**: `number`

Defined in: [index.ts:9929](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9929)

Sentences in prose, headings, and list items; code blocks are left out.

***

### paragraphs

> **paragraphs**: `number`

Defined in: [index.ts:9931](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9931)

Paragraphs: blocks of prose between blank lines (headings, lists, and code are not).

***

### averageSentenceWords

> **averageSentenceWords**: `number`

Defined in: [index.ts:9933](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9933)

Words in a sentence on average, to one decimal place; 0 when there are no sentences.

***

### longestSentence

> **longestSentence**: [`LongestSentence`](LongestSentence.md) \| `null`

Defined in: [index.ts:9935](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L9935)

The longest sentence, or null when there are no sentences. Offsets are in the given text.
