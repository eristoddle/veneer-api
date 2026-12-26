# Interface: TextStats

Defined in: [index.ts:10399](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L10399)

The numbers `textStats` reads from a text.

## Properties

### words

> **words**: `number`

Defined in: [index.ts:10401](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L10401)

Words (`countWords`), front matter left out.

***

### characters

> **characters**: `number`

Defined in: [index.ts:10403](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L10403)

Characters of the text after front matter, spaces and line breaks included.

***

### charactersNoSpaces

> **charactersNoSpaces**: `number`

Defined in: [index.ts:10405](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L10405)

Characters of the text after front matter, whitespace left out.

***

### sentences

> **sentences**: `number`

Defined in: [index.ts:10407](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L10407)

Sentences in prose, headings, and list items; code blocks are left out.

***

### paragraphs

> **paragraphs**: `number`

Defined in: [index.ts:10409](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L10409)

Paragraphs: blocks of prose between blank lines (headings, lists, and code are not).

***

### averageSentenceWords

> **averageSentenceWords**: `number`

Defined in: [index.ts:10411](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L10411)

Words in a sentence on average, to one decimal place; 0 when there are no sentences.

***

### longestSentence

> **longestSentence**: [`LongestSentence`](LongestSentence.md) \| `null`

Defined in: [index.ts:10413](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L10413)

The longest sentence, or null when there are no sentences. Offsets are in the given text.
