# Interface: EditorInputHooks

Defined in: [index.ts:4922](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L4922)

What the kernel hands the editor to ask a plugin's editing mode (Story 53.4, AD-4, AD-8): the
plugin answers with data, the editor applies and draws it. Keys are asked only while a file of a
plugin's `documentTypes` is open; completion is asked in markdown too (Story 54.4).

## Methods

### key()

> **key**(`key`): [`KeyEdit`](KeyEdit.md) \| `null`

Defined in: [index.ts:4924](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L4924)

The writer pressed `key`: an edit to apply as one transaction, or null for the key's normal job.

#### Parameters

##### key

[`EditorKey`](../type-aliases/EditorKey.md)

#### Returns

[`KeyEdit`](KeyEdit.md) \| `null`

***

### complete()

> **complete**(`head`): [`CompletionList`](CompletionList.md) \| `null`

Defined in: [index.ts:4926](https://github.com/eristoddle/veneer/blob/5c42338ee75b8d7cedccc6e8a2ed9f138e18252a/packages/api/src/index.ts#L4926)

The caret is at `head` after a change: a list for the popup, or null.

#### Parameters

##### head

`number`

#### Returns

[`CompletionList`](CompletionList.md) \| `null`
