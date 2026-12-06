# Interface: EditorInputHooks

Defined in: [index.ts:5075](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L5075)

What the kernel hands the editor to ask a plugin's editing mode (Story 53.4, AD-4, AD-8): the
plugin answers with data, the editor applies and draws it. Keys are asked only while a file of a
plugin's `documentTypes` is open; completion is asked in markdown too (Story 54.4).

## Methods

### key()

> **key**(`key`): [`KeyEdit`](KeyEdit.md) \| `null`

Defined in: [index.ts:5077](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L5077)

The writer pressed `key`: an edit to apply as one transaction, or null for the key's normal job.

#### Parameters

##### key

[`EditorKey`](../type-aliases/EditorKey.md)

#### Returns

[`KeyEdit`](KeyEdit.md) \| `null`

***

### complete()

> **complete**(`head`): [`CompletionList`](CompletionList.md) \| `null`

Defined in: [index.ts:5079](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L5079)

The caret is at `head` after a change: a list for the popup, or null.

#### Parameters

##### head

`number`

#### Returns

[`CompletionList`](CompletionList.md) \| `null`
