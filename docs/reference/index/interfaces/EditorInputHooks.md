# Interface: EditorInputHooks

Defined in: [index.ts:4802](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L4802)

What the kernel hands the editor to ask a plugin's editing mode (Story 53.4, AD-4, AD-8): the
plugin answers with data, the editor applies and draws it. Keys are asked only while a file of a
plugin's `documentTypes` is open; completion is asked in markdown too (Story 54.4).

## Methods

### key()

> **key**(`key`): [`KeyEdit`](KeyEdit.md) \| `null`

Defined in: [index.ts:4804](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L4804)

The writer pressed `key`: an edit to apply as one transaction, or null for the key's normal job.

#### Parameters

##### key

[`EditorKey`](../type-aliases/EditorKey.md)

#### Returns

[`KeyEdit`](KeyEdit.md) \| `null`

***

### complete()

> **complete**(`head`): [`CompletionList`](CompletionList.md) \| `null`

Defined in: [index.ts:4806](https://github.com/eristoddle/veneer/blob/4fb26faaf8c0337c80fe5b77c8819fcf0d8b631c/packages/api/src/index.ts#L4806)

The caret is at `head` after a change: a list for the popup, or null.

#### Parameters

##### head

`number`

#### Returns

[`CompletionList`](CompletionList.md) \| `null`
