# Interface: SpeechReadOptions

Defined in: [index.ts:6026](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L6026)

What `api.speech.read` reads. Added in 0.79.0.

## Properties

### from

> **from**: `"selection"` \| `"caret"`

Defined in: [index.ts:6028](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L6028)

`caret`: from the sentence at the caret to the end of the document. `selection`: only the selection.

***

### skip?

> `optional` **skip?**: `object`[]

Defined in: [index.ts:6043](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L6043)

Stretches of the document the reader leaves out, as `{ from, to }` offsets into
`api.editor.getText()`: up to 5,000, sorted or not, overlapping ones allowed. A sentence wholly
inside a range is not read; a range inside a sentence is cut from what is spoken, and the
highlight still covers the sentence. The kernel moves the ranges through edits the writer makes
while the read runs. A bad list rejects with `SPEECH_ERROR.badSkip`. Added in 0.86.0.

#### from

> **from**: `number`

#### to

> **to**: `number`

#### Example

```ts
const text = api.editor.getText() ?? ''
const cue = text.indexOf('> VISUAL:')
await api.speech.read({ from: 'caret', skip: [{ from: cue, to: text.indexOf('\n', cue) }] })
```
