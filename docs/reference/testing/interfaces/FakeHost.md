# Interface: FakeHost

Defined in: [testing.ts:456](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L456)

## Properties

### history

> `readonly` **history**: [`FakeHistory`](FakeHistory.md)

Defined in: [testing.ts:458](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L458)

The in-memory history `api.history` reads and writes (Story 9.13).

***

### notices

> `readonly` **notices**: `object`[]

Defined in: [testing.ts:460](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L460)

The notices `api.notify` let through (at most `NOTICE_LIMIT_PER_MINUTE` a minute), in order (Story 9.20).

#### message

> **message**: `string`

#### action?

> `optional` **action?**: `object`

##### action.label

> **label**: `string`

##### action.surface

> **surface**: `string`

***

### projectData

> `readonly` **projectData**: `Map`\<`string`, `string`\>

Defined in: [testing.ts:462](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L462)

The JSON text `api.projectData` holds for this plugin, by key (Story 9.26).

***

### projectFolder

> `readonly` **projectFolder**: `Map`\<`string`, `string`\>

Defined in: [testing.ts:464](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L464)

The JSON text `api.projectFolder` holds for this plugin, by relative path (Epic 122).

***

### reports

> `readonly` **reports**: `Map`\<`string`, [`SavedReport`](../../index/interfaces/SavedReport.md)\>

Defined in: [testing.ts:466](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L466)

The reports `api.reports` holds for this plugin, by id (Epic 104).

***

### voiceEdits

> `readonly` **voiceEdits**: `Map`\<`string`, [`VoiceEdit`](../../index/interfaces/VoiceEdit.md)[]\>

Defined in: [testing.ts:468](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L468)

The kept edits `api.voiceEdits` reads, by voice id; put some in to test a voice (Epic 112).

***

### netRequests

> `readonly` **netRequests**: [`NetRequest`](../../index/interfaces/NetRequest.md)[]

Defined in: [testing.ts:492](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L492)

Every `api.net.fetch` request that was allowed through, in order.

***

### secrets

> `readonly` **secrets**: `Map`\<`string`, `string`\>

Defined in: [testing.ts:494](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L494)

The secrets `api.secrets` holds for this plugin, by name (Story 9.8).

***

### exported

> `readonly` **exported**: [`ExportFile`](../../index/interfaces/ExportFile.md)[]

Defined in: [testing.ts:496](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L496)

Every file `api.export.saveAs` was given, in order; the fake "writer" always saves (Story 9.8).

***

### pdfs

> `readonly` **pdfs**: [`PdfExport`](../../index/interfaces/PdfExport.md)[]

Defined in: [testing.ts:498](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L498)

Every PDF request `api.export.exportPdf` was given, in order; the fake "writer" always saves (Story 53.8).

***

### clipboard

> `readonly` **clipboard**: `object`

Defined in: [testing.ts:503](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L503)

What `api.clipboard` holds (Story 11.2): set `text` or `html` to seed a read; a write or
`writeImage` replaces it. `image` is the project path last given to `writeImage`.

#### text

> **text**: `string`

#### html

> **html**: `string` \| `null`

#### image

> **image**: `string` \| `null`

***

### pickedImages

> `readonly` **pickedImages**: [`PickedImage`](../../index/interfaces/PickedImage.md)[][]

Defined in: [testing.ts:505](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L505)

What `api.workspace.pickImages` resolves next, in order (Story 11.13); empty is a cancel.

***

### revealed

> `readonly` **revealed**: `string`[]

Defined in: [testing.ts:507](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L507)

Every path `api.workspace.revealImage` was given, in order (Story 11.13).

***

### revealedEntries

> `readonly` **revealedEntries**: `string`[]

Defined in: [testing.ts:509](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L509)

Every path `api.workspace.reveal` was given, in order (Story 18.1).

***

### openedFolders

> `readonly` **openedFolders**: `object`[]

Defined in: [testing.ts:511](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L511)

Every folder `api.workspace.openFolder` opened, in order (Story 18.1).

#### path

> **path**: `string`

#### newWindow

> **newWindow**: `boolean`

***

### openedInNewWindow

> `readonly` **openedInNewWindow**: `string`[]

Defined in: [testing.ts:513](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L513)

Every document `api.workspace.open(path, { newWindow: true })` opened (Story 18.1).

***

### lazyPages

> `readonly` **lazyPages**: `object`[]

Defined in: [testing.ts:515](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L515)

Pages `createFromTemplate` opened with `lazy: true`: shown, nothing written (0.55.0).

#### path

> **path**: `string`

#### text

> **text**: `string`

***

### sounds

> `readonly` **sounds**: `object`[]

Defined in: [testing.ts:517](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L517)

Every `api.sound.play` and `api.sound.loop` in order; a loop is `loop: true` (0.55.0).

#### id

> **id**: `string`

#### volume

> **volume**: `number`

#### loop

> **loop**: `boolean`

#### stopped

> **stopped**: `boolean`

***

### pageLook

> `readonly` **pageLook**: [`PageLook`](../../index/interfaces/PageLook.md) \| `null`

Defined in: [testing.ts:519](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L519)

The plugin's current page look, or null (0.55.0).

***

### commandsRun

> `readonly` **commandsRun**: `string`[]

Defined in: [testing.ts:526](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L526)

The IDs of other commands `api.commands.run` was asked to run, in order (0.55.0).

***

### gridAnswers

> `readonly` **gridAnswers**: (\{ `rows`: `number`; `cols`: `number`; \} \| `null`)[]

Defined in: [testing.ts:528](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L528)

What `api.workspace.pickGrid` resolves next, in order (Story 11.8); `null` or empty is a cancel.

***

### reloadCount

> `readonly` **reloadCount**: `number`

Defined in: [testing.ts:530](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L530)

How many times `api.resources.reload` ran (Story 13.5).

***

### askAnswers

> `readonly` **askAnswers**: (`string` \| `null`)[]

Defined in: [testing.ts:532](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L532)

What `api.workspace.ask` resolves next, in order (Story 13.5); `null` or empty is a cancel.

***

### asked

> `readonly` **asked**: [`AskOptions`](../../index/interfaces/AskOptions.md)[]

Defined in: [testing.ts:534](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L534)

Every `api.workspace.ask` the plugin made, in order.

***

### modelRequests

> `readonly` **modelRequests**: [`PluginCompletion`](../../index/interfaces/PluginCompletion.md)[]

Defined in: [testing.ts:536](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L536)

Every `api.providers` request that was allowed through, in order.

***

### imageRequests

> `readonly` **imageRequests**: [`PluginImageRequest`](../../index/interfaces/PluginImageRequest.md)[]

Defined in: [testing.ts:540](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L540)

Every `api.providers.image` request that was allowed through, in order.

***

### speechListens

> `readonly` **speechListens**: `number`

Defined in: [testing.ts:542](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L542)

How many `api.speech.listen` calls were allowed through (0.67.0).

***

### speechReads

> `readonly` **speechReads**: `object`[]

Defined in: [testing.ts:547](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L547)

Reading aloud (0.79.0): every `api.speech.read` that was allowed through (`from`), and every
control a live handle sent (`pause`, `setSpeed:1.5`, and so on), in order.

#### from

> **from**: `"selection"` \| `"caret"`

#### skip?

> `optional` **skip?**: `object`[]

***

### speechReadControls

> `readonly` **speechReadControls**: `string`[]

Defined in: [testing.ts:548](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L548)

***

### pronunciations

> `readonly` **pronunciations**: `Map`\<`string`, `string`\>

Defined in: [testing.ts:550](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L550)

The pronunciations the plugin has taught (0.89.0): word to sounds-like text. `speech.pronunciations` seeds it.

***

### said

> `readonly` **said**: `string`[]

Defined in: [testing.ts:552](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L552)

The phrases `api.speech.sayOnce` was asked to say (0.89.0), in order.

***

### speechReadStatus

> `readonly` **speechReadStatus**: [`SpeechReadStatus`](../../index/interfaces/SpeechReadStatus.md)

Defined in: [testing.ts:554](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L554)

Where the fake's read is now.

***

### programRuns

> `readonly` **programRuns**: `object`[]

Defined in: [testing.ts:558](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L558)

Every `api.programs.run` that was allowed through, in order (0.68.0).

#### name

> **name**: `string`

#### args

> **args**: `string`[]

#### options

> **options**: [`ProgramRunOptions`](../../index/interfaces/ProgramRunOptions.md) \| `undefined`

***

### fieldSuggestions

> `readonly` **fieldSuggestions**: `Map`\<`string`, `Map`\<`string`, `string`[]\>\>

Defined in: [testing.ts:560](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L560)

What `api.workspace.setFieldSuggestions` holds now, `typeId` then `key` (0.68.0).

***

### chatOpened

> `readonly` **chatOpened**: [`ChatOpenOptions`](../../index/interfaces/ChatOpenOptions.md)[]

Defined in: [testing.ts:562](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L562)

Every `api.chat.open` that was allowed through, in order (0.59.0).

***

### api

> `readonly` **api**: [`PluginApi`](../../index/interfaces/PluginApi.md)

Defined in: [testing.ts:566](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L566)

The API object handed to `onload`.

***

### edits

> `readonly` **edits**: [`FakeEdit`](FakeEdit.md)[]

Defined in: [testing.ts:609](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L609)

Every edit applied to the open document, in order.

***

### modes

> `readonly` **modes**: `ReadonlyMap`\<`string`, `unknown`\>

Defined in: [testing.ts:611](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L611)

Live `api.editor.registerMode` registrations: mode ID to its extension set.

***

### blockRenderers

> `readonly` **blockRenderers**: `ReadonlyMap`\<`string`, [`BlockRenderer`](../../index/type-aliases/BlockRenderer.md)\>

Defined in: [testing.ts:613](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L613)

Live `api.editor.registerBlockRenderer` registrations: contribution ID to its handler.

***

### syntaxRenderers

> `readonly` **syntaxRenderers**: `ReadonlyMap`\<`string`, [`SyntaxRenderer`](../../index/type-aliases/SyntaxRenderer.md)\>

Defined in: [testing.ts:615](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L615)

Live `api.editor.onRenderSyntax` registrations: contribution ID to its handler (Story 22.4).

***

### syntaxClicks

> `readonly` **syntaxClicks**: `ReadonlyMap`\<`string`, [`SyntaxClickHandler`](../../index/type-aliases/SyntaxClickHandler.md)\>

Defined in: [testing.ts:617](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L617)

Live `api.editor.onSyntaxClick` registrations: contribution ID to its handler.

***

### marks

> `readonly` **marks**: `ReadonlyMap`\<`string`, [`Mark`](../../index/interfaces/Mark.md)[]\>

Defined in: [testing.ts:622](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L622)

The marks the plugin has set with `api.editor.setMarks` (Story 9.17): set ID to its marks.
Opening another document or switching project clears them, as the kernel does.

***

### textStyles

> `readonly` **textStyles**: `ReadonlyMap`\<`string`, [`TextStyle`](../../index/interfaces/TextStyle.md)[]\>

Defined in: [testing.ts:627](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L627)

The text styles the plugin has set with `api.editor.setTextStyles` (Story 53.3): set ID to
its styles. Opening another document or switching project clears them, as the kernel does.

***

### lineNotes

> `readonly` **lineNotes**: `ReadonlyMap`\<`string`, [`LineNote`](../../index/interfaces/LineNote.md)[]\>

Defined in: [testing.ts:629](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L629)

The line notes the plugin has set with `api.editor.setLineNotes` (API 0.87.0): set ID to its notes. Cleared when another document opens.

***

### status

> `readonly` **status**: `string`

Defined in: [testing.ts:631](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L631)

The line the plugin has shown with `api.editor.setStatus` (Story 53.5); empty when none. Cleared when another document opens.

***

### files

> `readonly` **files**: `Map`\<`string`, `string`\>

Defined in: [testing.ts:650](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L650)

Closed files by API path; `vault.process` reads and writes here.

***

### images

> `readonly` **images**: [`FakeSavedImage`](FakeSavedImage.md)[]

Defined in: [testing.ts:654](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L654)

Every `vault.saveImage` call, in order.

***

### textReplacements

> `readonly` **textReplacements**: [`TextReplacement`](../../index/interfaces/TextReplacement.md)[]

Defined in: [testing.ts:656](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L656)

What `api.workspace.textReplacements` resolves (Story 17.8); push pairs to seed it.

***

### attachments

> `readonly` **attachments**: [`FakeSavedAttachment`](FakeSavedAttachment.md)[]

Defined in: [testing.ts:660](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L660)

Every `vault.saveAttachment` call, in order; `setImageFailure` and `holdImages` apply too.

***

### views

> `readonly` **views**: `ReadonlyMap`\<`string`, [`SurfaceView`](../../index/type-aliases/SurfaceView.md)\>

Defined in: [testing.ts:674](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L674)

The last view `api.surfaces.setView` gave each declared surface, by surface ID.

***

### headers

> `readonly` **headers**: `ReadonlyMap`\<`string`, [`SurfaceHeader`](../../index/interfaces/SurfaceHeader.md)\>

Defined in: [testing.ts:676](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L676)

The last header `api.surfaces.setHeader` gave each declared surface, by surface ID (Story 87.1).

***

### opens

> `readonly` **opens**: `string`[]

Defined in: [testing.ts:687](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L687)

Every path `workspace.open` opened, in order.

***

### modelToolDetails

> `readonly` **modelToolDetails**: `Map`\<`string`, `string`\>

Defined in: [testing.ts:701](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L701)

What the plugin last said with `api.ai.describeModelTool`, by tool ID (Story 27.2).

***

### openedExternal

> `readonly` **openedExternal**: `string`[]

Defined in: [testing.ts:703](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L703)

Every address `api.workspace.openExternal` was given, in order (Story 27.3).

***

### openedWeb

> `readonly` **openedWeb**: `object`[]

Defined in: [testing.ts:705](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L705)

Every `api.web.open` call that was allowed, in order (0.82.0): the site and the address, if any.

#### siteId

> **siteId**: `string`

#### url?

> `optional` **url?**: `string`

***

### renderedTables

> `readonly` **renderedTables**: `string`[]

Defined in: [testing.ts:707](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L707)

Every table `api.render.tableToPng` was given, in order (0.82.0).

***

### paletteItems

> `readonly` **paletteItems**: `ReadonlyMap`\<`string`, [`PaletteItem`](../../index/interfaces/PaletteItem.md)[]\>

Defined in: [testing.ts:715](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L715)

The last items `api.palette.setItems` gave each declared provider, by provider ID.

***

### folders

> `readonly` **folders**: `Set`\<`string`\>

Defined in: [testing.ts:721](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L721)

Empty folders `createFolder` made (folders holding a file show through `files`).

***

### created

> `readonly` **created**: `string`[]

Defined in: [testing.ts:723](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L723)

Every path `vault.create` and `createFolder` made, in order.

***

### renames

> `readonly` **renames**: `object`[]

Defined in: [testing.ts:725](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L725)

Every rename or move, in order.

#### from

> **from**: `string`

#### to

> **to**: `string`

#### kind

> **kind**: `"file"` \| `"folder"`

***

### copies

> `readonly` **copies**: `object`[]

Defined in: [testing.ts:727](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L727)

Every `vault.copy`, in order.

#### from

> **from**: `string`

#### to

> **to**: `string`

***

### trashed

> `readonly` **trashed**: `string`[]

Defined in: [testing.ts:729](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L729)

Every path `vault.trash` trashed, in order.

***

### begunRowActions

> `readonly` **begunRowActions**: `object`[]

Defined in: [testing.ts:736](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L736)

Every `surfaces.beginRowAction` call, in order.

#### surfaceId

> **surfaceId**: `string`

#### actionId

> **actionId**: `string`

#### rowId

> **rowId**: `string`

***

### searches

> `readonly` **searches**: `string`[]

Defined in: [testing.ts:738](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L738)

Every query `vault.search` searched (an empty one never searches), in order.

***

### searchFolders

> `readonly` **searchFolders**: `string`[]

Defined in: [testing.ts:740](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L740)

The `folder` of every `api.vault.search` call, in order; '' is the whole project (Story 18.2).

***

### selections

> `readonly` **selections**: `object`[]

Defined in: [testing.ts:747](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L747)

Every `workspace.open` that carried `select`, in order.

#### path

> **path**: `string`

#### from

> **from**: `number`

#### to

> **to**: `number`

***

### projectList

> `readonly` **projectList**: readonly [`ProjectListEntry`](../../index/interfaces/ProjectListEntry.md)[]

Defined in: [testing.ts:792](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L792)

The projects as the fake lists them now, in order (0.91.0).

***

### projectFileOpens

> `readonly` **projectFileOpens**: readonly `object`[]

Defined in: [testing.ts:794](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L794)

Every `api.projects.open(id, { file })` the plugin made, in order (0.95.0).

***

### widgetViews

> `readonly` **widgetViews**: `ReadonlyMap`\<`string`, [`ViewItem`](../../index/interfaces/ViewItem.md)[]\>

Defined in: [testing.ts:796](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L796)

The last rows `api.widgets.setView` gave each declared widget, by widget id (0.88.0).

***

### widgetNotices

> `readonly` **widgetNotices**: `object`[]

Defined in: [testing.ts:798](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L798)

Every `api.widgets.notify` call, in order (0.88.0).

#### id

> **id**: `string`

#### message

> **message**: `string`

***

### shown

> `readonly` **shown**: `string`[]

Defined in: [testing.ts:804](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L804)

Every `surfaces.show` call, by surface ID, in order.

***

### shownFocus

> `readonly` **shownFocus**: (`string` \| `undefined`)[]

Defined in: [testing.ts:806](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L806)

The `focus` option of every `surfaces.show` call, one entry per call (Story 9.23).

***

### closed

> `readonly` **closed**: `string`[]

Defined in: [testing.ts:808](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L808)

Every `surfaces.close` call, in order (Story 9.22).

## Methods

### projectDataChanged()

> **projectDataChanged**(`key`): `Promise`\<`void`\>

Defined in: [testing.ts:470](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L470)

Simulates a pull or checkout changing `key` on disk: emits `project-data:changed` to the plugin.

#### Parameters

##### key

`string`

#### Returns

`Promise`\<`void`\>

***

### promptContext()

> **promptContext**(`request`): `Promise`\<[`PromptContext`](../../index/interfaces/PromptContext.md) \| `null`\>

Defined in: [testing.ts:475](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L475)

Asks the plugin's `api.ai.onPromptContext` handler the way the selection box does (Epic 46.3):
null when it has none, or answers nothing in `PROMPT_CONTEXT_TIMEOUT_MS`.

#### Parameters

##### request

[`PromptContextRequest`](../../index/interfaces/PromptContextRequest.md)

#### Returns

`Promise`\<[`PromptContext`](../../index/interfaces/PromptContext.md) \| `null`\>

***

### rewriteMarks()

> **rewriteMarks**(`text`, `original?`): `Promise`\<[`RewriteMark`](../../index/interfaces/RewriteMark.md)[]\>

Defined in: [testing.ts:481](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L481)

Asks the plugin's `api.ai.onRewriteMarks` handler the way the selection box does (Story
60.3): the marks for one option's `text`, clamped to the text and ordered; empty when it has
no handler or answers nothing in `PROMPT_CONTEXT_TIMEOUT_MS`.

#### Parameters

##### text

`string`

##### original?

`string`

#### Returns

`Promise`\<[`RewriteMark`](../../index/interfaces/RewriteMark.md)[]\>

***

### resolveContext()

> **resolveContext**(`id`, `request`): `Promise`\<[`ContextBlock`](../../index/interfaces/ContextBlock.md) \| `null`\>

Defined in: [testing.ts:486](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L486)

Asks the provider attached with `api.context.provide` the way the kernel does (0.84.0): its
block, or null when it has none, throws, or answers nothing in `CONTEXT_PROVIDER_TIMEOUT_MS`.

#### Parameters

##### id

`string`

##### request

[`ContextRequest`](../../index/interfaces/ContextRequest.md)

#### Returns

`Promise`\<[`ContextBlock`](../../index/interfaces/ContextBlock.md) \| `null`\>

***

### contextChoices()

> **contextChoices**(`id`, `request`): `Promise`\<[`ContextChoice`](../../index/interfaces/ContextChoice.md)[]\>

Defined in: [testing.ts:488](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L488)

The chip menu entries the provider's `choices` returns for the request.

#### Parameters

##### id

`string`

##### request

[`ContextRequest`](../../index/interfaces/ContextRequest.md)

#### Returns

`Promise`\<[`ContextChoice`](../../index/interfaces/ContextChoice.md)[]\>

***

### setContextFiles()

> **setContextFiles**(`id`, `files`): `void`

Defined in: [testing.ts:490](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L490)

Feeds `api.context.files` for the provider; a file whose folder is not '' sits in a subfolder.

#### Parameters

##### id

`string`

##### files

[`ContextFile`](../../index/interfaces/ContextFile.md)[]

#### Returns

`void`

***

### typing()

> **typing**(`kind`, `detail?`): `void`

Defined in: [testing.ts:524](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L524)

Simulates the writer's keystroke for `api.editor.onTyping` listeners (0.55.0). The detail
defaults to `{ nearLineEnd: false }` (0.65.0).

#### Parameters

##### kind

[`TypingKind`](../../index/type-aliases/TypingKind.md)

##### detail?

`Partial`\<[`TypingDetail`](../../index/interfaces/TypingDetail.md)\>

#### Returns

`void`

***

### releaseModel()

> **releaseModel**(): `void`

Defined in: [testing.ts:538](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L538)

With the `slowModel` option: lets every waiting `api.providers` call answer.

#### Returns

`void`

***

### endRead()

> **endRead**(): `void`

Defined in: [testing.ts:556](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L556)

Ends the read the way finishing the document does, so `ended` resolves and listeners hear `idle`.

#### Returns

`void`

***

### endChatSession()

> **endChatSession**(`event`): `void`

Defined in: [testing.ts:564](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L564)

Ends the chat session as the writer would: calls the `api.chat.onSessionEnded` handlers (0.59.0).

#### Parameters

##### event

[`ChatSessionEndedEvent`](../../index/interfaces/ChatSessionEndedEvent.md)

#### Returns

`void`

***

### load()

> **load**(): `Promise`\<`void`\>

Defined in: [testing.ts:568](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L568)

Calls `onload(api)`.

#### Returns

`Promise`\<`void`\>

***

### run()

> **run**(`commandId`, ...`args`): `Promise`\<`unknown`\>

Defined in: [testing.ts:570](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L570)

Runs a declared command's handler; rejects if the plugin attached none.

#### Parameters

##### commandId

`string`

##### args

...`unknown`[]

#### Returns

`Promise`\<`unknown`\>

***

### emit()

> **emit**(`event`): `Promise`\<`void`\>

Defined in: [testing.ts:572](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L572)

Delivers an event to every listener the plugin subscribed for its `type`.

#### Parameters

##### event

[`VeneerEvent`](../../index/interfaces/VeneerEvent.md)

#### Returns

`Promise`\<`void`\>

***

### switchProject()

> **switchProject**(`project`, `next?`): `Promise`\<`void`\>

Defined in: [testing.ts:578](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L578)

Switches to another project the way the kernel would: replaces the closed files with
`files` (paths relative to the new root), clears the open document unless `text` is
given with `openPath`, then emits one `project:switched` with `name` and `kind`.

#### Parameters

##### project

###### name

`string`

###### kind?

`"project"` \| `"loose"`

##### next?

###### files?

`Record`\<`string`, `string`\>

###### openPath?

`string`

###### text?

`string` \| `null`

#### Returns

`Promise`\<`void`\>

***

### unload()

> **unload**(): `Promise`\<`void`\>

Defined in: [testing.ts:583](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L583)

Calls `onunload()` and disposes everything the plugin registered.

#### Returns

`Promise`\<`void`\>

***

### liveDisposables()

> **liveDisposables**(): `number`

Defined in: [testing.ts:585](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L585)

How many registrations and subscriptions are still live.

#### Returns

`number`

***

### mountEditor()

> **mountEditor**(`parent`): [`EditorHost`](../../index/interfaces/EditorHost.md)

Defined in: [testing.ts:593](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L593)

Calls the registered editor host factory with `parent` as the mount, the way the kernel
does (AD-18), then applies the default editing mode (the manifest's first, if registered)
as the kernel does on mount (FR-12). Throws if the plugin registered no host. Pass a jsdom
element in tests. The returned host includes the API's find operations and `select`; find state and
decorations belong to the registered editor factory, not the fake plugin facade.

#### Parameters

##### parent

`HTMLElement`

#### Returns

[`EditorHost`](../../index/interfaces/EditorHost.md)

***

### text()

> **text**(): `string` \| `null`

Defined in: [testing.ts:595](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L595)

The open document's text, or null.

#### Returns

`string` \| `null`

***

### setText()

> **setText**(`text`): `void`

Defined in: [testing.ts:597](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L597)

Replaces the open document's text (null: no document). Not recorded as an edit.

#### Parameters

##### text

`string` \| `null`

#### Returns

`void`

***

### changeText()

> **changeText**(`text`): `void`

Defined in: [testing.ts:602](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L602)

Replaces the open document's text (null: no document) the way the writer typing or a
document switch would, firing `editor.onChanged` listeners. Not recorded as an edit.

#### Parameters

##### text

`string` \| `null`

#### Returns

`void`

***

### setSelection()

> **setSelection**(`selection`): `void`

Defined in: [testing.ts:607](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L607)

Moves the main selection (origin `keyboard` unless given) and fires
`editor.onSelectionChanged` listeners when a document is open.

#### Parameters

##### selection

###### from

`number`

###### to

`number`

###### origin?

[`SelectionOrigin`](../../index/type-aliases/SelectionOrigin.md)

#### Returns

`void`

***

### pressKey()

> **pressKey**(`key`): `boolean`

Defined in: [testing.ts:638](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L638)

Presses `key` the way the page does (Story 53.4): asks the live `api.editor.onKey` handlers in
order, and applies the first valid answer as one edit (recorded in `edits`) with the caret at
its `caret`. Returns true when a handler took the key, false when the key would do its usual
job. A throwing or invalid handler counts as no answer.

#### Parameters

##### key

[`EditorKey`](../../index/type-aliases/EditorKey.md)

#### Returns

`boolean`

***

### completion()

> **completion**(): [`CompletionList`](../../index/interfaces/CompletionList.md) \| `null`

Defined in: [testing.ts:643](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L643)

Asks the live `api.editor.onComplete` handlers for the popup list at the caret (the selection's
`to`), as the page does after a change: the first valid list, or null.

#### Returns

[`CompletionList`](../../index/interfaces/CompletionList.md) \| `null`

***

### markClick()

> **markClick**(`setId`, `markId`): `Promise`\<`void`\>

Defined in: [testing.ts:648](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L648)

Clicks a mark the way the kernel does (Story 9.17): calls every live `onMarkClick` handler
for `setId` with the mark's ID, in order.

#### Parameters

##### setId

`string`

##### markId

`string`

#### Returns

`Promise`\<`void`\>

***

### setRemoteAllowed()

> **setRemoteAllowed**(`on`): `void`

Defined in: [testing.ts:652](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L652)

Flips the remote allowance and fires `resources.onChanged` listeners.

#### Parameters

##### on

`boolean`

#### Returns

`void`

***

### askImageDestination()

> **askImageDestination**(`request`): `Promise`\<[`ImageDestination`](../../index/interfaces/ImageDestination.md) \| `undefined`\>

Defined in: [testing.ts:658](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L658)

Asks the plugin's `vault.onImageDestination` handler, as the kernel would (Story 17.2).

#### Parameters

##### request

[`ImageDestinationRequest`](../../index/interfaces/ImageDestinationRequest.md)

#### Returns

`Promise`\<[`ImageDestination`](../../index/interfaces/ImageDestination.md) \| `undefined`\>

***

### setImageFailure()

> **setImageFailure**(`code`): `void`

Defined in: [testing.ts:662](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L662)

Makes later `vault.saveImage` calls reject with `code`, or succeed again with null.

#### Parameters

##### code

`string` \| `null`

#### Returns

`void`

***

### holdImages()

> **holdImages**(): () => `void`

Defined in: [testing.ts:667](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L667)

Holds every later `vault.saveImage` until the returned release is called, so a test can
edit the document while a save is in flight.

#### Returns

() => `void`

***

### setSetting()

> **setSetting**(`id`, `value`): `void`

Defined in: [testing.ts:672](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L672)

Sets a declared setting's value (null: back to its default) and fires `settings.onChanged`
listeners when it changed, as a write in the settings surface would.

#### Parameters

##### id

`string`

##### value

[`SettingValue`](../../index/type-aliases/SettingValue.md) \| `null`

#### Returns

`void`

***

### openItem()

> **openItem**(`surfaceId`, `itemId`): `Promise`\<`void`\>

Defined in: [testing.ts:681](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L681)

Opens a row the way the kernel does when the writer picks it: calls every live `onOpen`
handler for `surfaceId` with `itemId`, in registration order.

#### Parameters

##### surfaceId

`string`

##### itemId

`string`

#### Returns

`Promise`\<`void`\>

***

### pressAction()

> **pressAction**(`surfaceId`, `actionId`): `Promise`\<`void`\>

Defined in: [testing.ts:683](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L683)

Calls every live `onAction` handler for `surfaceId` with `actionId`.

#### Parameters

##### surfaceId

`string`

##### actionId

`string`

#### Returns

`Promise`\<`void`\>

***

### refreshSurface()

> **refreshSurface**(`surfaceId`): `Promise`\<`void`\>

Defined in: [testing.ts:685](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L685)

Calls every live `onRefresh` handler for `surfaceId`, as the kernel does before a redraw.

#### Parameters

##### surfaceId

`string`

#### Returns

`Promise`\<`void`\>

***

### callModelTool()

> **callModelTool**(`id`, `args`): `Promise`\<`string`\>

Defined in: [testing.ts:699](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L699)

Calls a model tool's handler as the kernel would for the model (Story 27.2): the text it
answered, cut to `MAX_MODEL_TOOL_RESULT`; a throw becomes a short error sentence. Rejects
`plugin/undeclared-contribution` for an undeclared ID and `plugin/no-handler` with none.

#### Parameters

##### id

`string`

##### args

[`ModelToolArgs`](../../index/type-aliases/ModelToolArgs.md)

#### Returns

`Promise`\<`string`\>

***

### runTool()

> **runTool**(`id`, `input?`, `signal?`, `report?`): `Promise`\<[`ToolResult`](../../index/type-aliases/ToolResult.md)\>

Defined in: [testing.ts:708](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L708)

#### Parameters

##### id

`string`

##### input?

`Partial`\<[`ToolInput`](../../index/interfaces/ToolInput.md)\>

##### signal?

`AbortSignal`

##### report?

[`ToolReport`](../../index/type-aliases/ToolReport.md)

#### Returns

`Promise`\<[`ToolResult`](../../index/type-aliases/ToolResult.md)\>

***

### runPaletteItem()

> **runPaletteItem**(`providerId`, `itemId`): `Promise`\<`void`\>

Defined in: [testing.ts:717](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L717)

Picks an item the way the palette does: calls every live `onRun` handler for the provider.

#### Parameters

##### providerId

`string`

##### itemId

`string`

#### Returns

`Promise`\<`void`\>

***

### refreshPalette()

> **refreshPalette**(`providerId`): `Promise`\<`void`\>

Defined in: [testing.ts:719](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L719)

Calls every live `palette.onRefresh` handler for the provider, as entering files mode does.

#### Parameters

##### providerId

`string`

#### Returns

`Promise`\<`void`\>

***

### rowAction()

> **rowAction**(`surfaceId`, `actionId`, `rowId`, `value?`): `Promise`\<`unknown`\>

Defined in: [testing.ts:734](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L734)

Finishes a row action the way the kernel does: calls every live `onRowAction` handler for
the surface, in order, and resolves to the last one's result.

#### Parameters

##### surfaceId

`string`

##### actionId

`string`

##### rowId

`string`

##### value?

`string`

#### Returns

`Promise`\<`unknown`\>

***

### holdSearches()

> **holdSearches**(): () => `void`

Defined in: [testing.ts:745](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L745)

Holds every later `vault.search` until the returned release is called. A search started
while another is held supersedes it: the held one rejects `vault/superseded` on release.

#### Returns

() => `void`

***

### input()

> **input**(`surfaceId`, `value`): `Promise`\<`void`\>

Defined in: [testing.ts:752](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L752)

Types in a view's input field the way the kernel reports it: calls every live `onInput`
handler for `surfaceId` with the whole `value`, in order.

#### Parameters

##### surfaceId

`string`

##### value

`string`

#### Returns

`Promise`\<`void`\>

***

### reorder()

> **reorder**(`surfaceId`, `event`): `Promise`\<`void`\>

Defined in: [testing.ts:757](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L757)

Moves a row the way the kernel does (Story 9.24): calls every live `onReorder` handler for
`surfaceId` with `event`, in order.

#### Parameters

##### surfaceId

`string`

##### event

[`ReorderEvent`](../../index/interfaces/ReorderEvent.md)

#### Returns

`Promise`\<`void`\>

***

### itemEdit()

> **itemEdit**(`surfaceId`, `itemId`, `value`): `Promise`\<`void`\>

Defined in: [testing.ts:762](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L762)

Edits a card's synopsis the way the kernel does (Story 29.1): calls every live `onItemEdit`
handler for `surfaceId` with the item and the new text, in order.

#### Parameters

##### surfaceId

`string`

##### itemId

`string`

##### value

`string`

#### Returns

`Promise`\<`void`\>

***

### check()

> **check**(`surfaceId`, `itemId`, `checked`): `Promise`\<`void`\>

Defined in: [testing.ts:768](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L768)

Ticks or unticks a row's checkbox the way the kernel does (0.105.0): calls every live
`onCheck` handler for `surfaceId` with the item and the new value, in order, when the last
view has `checked` on that row; otherwise does nothing.

#### Parameters

##### surfaceId

`string`

##### itemId

`string`

##### checked

`boolean`

#### Returns

`Promise`\<`void`\>

***

### formChange()

> **formChange**(`surfaceId`, `fieldId`, `value`): `Promise`\<`void`\>

Defined in: [testing.ts:773](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L773)

Changes a form field the way the kernel does (Story 9.25): calls every live `onFormChange`
handler for `surfaceId` with the field ID and value, in order.

#### Parameters

##### surfaceId

`string`

##### fieldId

`string`

##### value

[`FormValue`](../../index/type-aliases/FormValue.md)

#### Returns

`Promise`\<`void`\>

***

### formSubmit()

> **formSubmit**(`surfaceId`, `values`): `Promise`\<`void`\>

Defined in: [testing.ts:778](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L778)

Submits a form the way the kernel does (Story 9.25): calls every live `onFormSubmit`
handler for `surfaceId` with the values by field ID, in order.

#### Parameters

##### surfaceId

`string`

##### values

`Record`\<`string`, [`FormValue`](../../index/type-aliases/FormValue.md)\>

#### Returns

`Promise`\<`void`\>

***

### diffAction()

> **diffAction**(`surfaceId`, `action`, `changeId`): `Promise`\<`void`\>

Defined in: [testing.ts:783](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L783)

Chooses Accept or Reject on a diff's change the way the kernel does (Story 9.16): calls every
live `onDiffAction` handler for `surfaceId` with the action and the change's ID, in order.

#### Parameters

##### surfaceId

`string`

##### action

[`DiffAction`](../../index/type-aliases/DiffAction.md)

##### changeId

`string`

#### Returns

`Promise`\<`void`\>

***

### runSummary()

> **runSummary**(`id`, `projectName`, `today?`): `Promise`\<[`ProjectSummary`](../../index/interfaces/ProjectSummary.md)\>

Defined in: [testing.ts:790](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L790)

Runs the summary handler registered for `id` against a listed project, the way the kernel
does: a read-only reader over that project's `files`, the 1 MB file cap, the 2,000-read cap,
and the same check of the answer (a malformed one rejects `projects/bad-summary`). `today`
defaults to `2026-01-15`. Rejects `projects/unknown` for a project not in the list.

#### Parameters

##### id

`string`

##### projectName

`string`

##### today?

`string`

#### Returns

`Promise`\<[`ProjectSummary`](../../index/interfaces/ProjectSummary.md)\>

***

### refreshWidget()

> **refreshWidget**(`id`, `context?`): `Promise`\<`void`\>

Defined in: [testing.ts:800](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L800)

Calls every live `api.widgets.onRefresh` handler for `id`, as the kernel does on a refresh (0.88.0).

#### Parameters

##### id

`string`

##### context?

###### document

`string` \| `null`

#### Returns

`Promise`\<`void`\>

***

### widgetAction()

> **widgetAction**(`id`, `actionId`): `Promise`\<`void`\>

Defined in: [testing.ts:802](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L802)

Presses a button on a widget's card: calls every live `api.widgets.onAction` handler (0.88.0).

#### Parameters

##### id

`string`

##### actionId

`string`

#### Returns

`Promise`\<`void`\>

***

### closeSurface()

> **closeSurface**(`id`): `void`

Defined in: [testing.ts:814](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/testing.ts#L814)

The writer closes the surface: aborts every signal `surfaces.closeSignal` gave for it (not
recorded in `closed`, which holds the plugin's own calls). The fake treats every surface as
showing when asked, unlike the kernel, which gives an aborted signal for one not showing.

#### Parameters

##### id

`string`

#### Returns

`void`
