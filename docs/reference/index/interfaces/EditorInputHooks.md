# Interface: EditorInputHooks

Defined in: [index.ts:4691](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L4691)

What the kernel hands the editor to ask a plugin's editing mode (Story 53.4, AD-4, AD-8): the
plugin answers with data, the editor applies and draws it. Keys are asked only while a file of a
plugin's `documentTypes` is open; completion is asked in markdown too (Story 54.4).

## Methods

### key()

> **key**(`key`): [`KeyEdit`](KeyEdit.md) \| `null`

Defined in: [index.ts:4693](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L4693)

The writer pressed `key`: an edit to apply as one transaction, or null for the key's normal job.

#### Parameters

##### key

[`EditorKey`](../type-aliases/EditorKey.md)

#### Returns

[`KeyEdit`](KeyEdit.md) \| `null`

***

### complete()

> **complete**(`head`): [`CompletionList`](CompletionList.md) \| `null`

Defined in: [index.ts:4695](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L4695)

The caret is at `head` after a change: a list for the popup, or null.

#### Parameters

##### head

`number`

#### Returns

[`CompletionList`](CompletionList.md) \| `null`
