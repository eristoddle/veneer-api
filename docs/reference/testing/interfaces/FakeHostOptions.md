# Interface: FakeHostOptions

Defined in: [testing.ts:256](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L256)

## Properties

### projects?

> `optional` **projects?**: [`FakeProject`](FakeProject.md)[]

Defined in: [testing.ts:261](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L261)

The writer's list of projects for `api.projects` (Epic 94). Each is listed with an id
`p1`, `p2`, ... in order. `runSummary` runs a registered summary against one of them.

***

### projectPicks?

> `optional` **projectPicks?**: [`FakeProject`](FakeProject.md)[]

Defined in: [testing.ts:263](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L263)

Folders `api.projects.add` would pick, in order; once used up the pick is canceled.

***

### recentProjects?

> `optional` **recentProjects?**: [`FakeProject`](FakeProject.md)[]

Defined in: [testing.ts:265](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L265)

Recent folders `api.projects.addFromRecent` offers, with the ids `r1`, `r2`, ...

***

### secretPrompts?

> `optional` **secretPrompts?**: `Record`\<`string`, `string` \| `null`\>

Defined in: [testing.ts:270](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L270)

What `api.secrets.prompt` does per sealed secret name (Story 44.1): a string is the value the
writer typed (stored, resolves true); null (or a name left out) is Cancel (resolves false).

***

### secretSites?

> `optional` **secretSites?**: `Record`\<`string`, `string`\>

Defined in: [testing.ts:276](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L276)

The site address the writer types with a `writerHost` secret (0.77.0), per secret name, such as
`https://example.com`. A secret with `writerHost` whose address is left out (or not an https
address) is Cancel.

***

### oauthSignIn?

> `optional` **oauthSignIn?**: `Record`\<`string`, `boolean`\>

Defined in: [testing.ts:281](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L281)

What `api.oauth.signIn` does per service name (0.78.0): `true` (the default) signs in, `false`
is the writer cancelling. The fake never opens a browser or holds a token.

***

### oauthSignedIn?

> `optional` **oauthSignedIn?**: `string`[]

Defined in: [testing.ts:283](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L283)

Services already signed in (a client stored), by name (0.78.0).

***

### installedPlugins?

> `optional` **installedPlugins?**: [`PluginManifest`](../../index/interfaces/PluginManifest.md)[]

Defined in: [testing.ts:285](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L285)

Other plugins `api.plugins` reports besides this one (Epic 35), as installed and on.

***

### speech?

> `optional` **speech?**: `object`

Defined in: [testing.ts:295](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L295)

What `api.speech.status` answers (default `ready`), and what `api.speech.listen` says next, in
order (0.67.0): a string is the words heard, `null` is the writer cancelling. When the list
runs out `listen` resolves `{ text: '' }`. `speechFailure` makes `listen` reject with that
code instead. For a plugin that reads aloud (`speech.reads`, 0.79.0): `readNothing` makes
`api.speech.read` resolve `null` (nothing to read, or the writer said no to a remote voice),
and `readFailure` makes it reject with that code. A started read stays `reading` until the test
calls `endRead()` or the handle's `stop`.

#### status?

> `optional` **status?**: [`SpeechStatus`](../../index/type-aliases/SpeechStatus.md)

#### heard?

> `optional` **heard?**: (`string` \| `null`)[]

#### failure?

> `optional` **failure?**: `string`

#### readNothing?

> `optional` **readNothing?**: `boolean`

#### readFailure?

> `optional` **readFailure?**: `string`

#### pronunciations?

> `optional` **pronunciations?**: `Record`\<`string`, `string`\>

Words already on the project's pronunciation list (0.89.0).

***

### programs?

> `optional` **programs?**: `object`

Defined in: [testing.ts:310](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L310)

How `api.programs` answers (0.68.0). Every declared program counts as installed unless it is
in `missing` (then `available` says not found and `run` rejects `program/not-found`).
`results` are what the next runs resolve with, in order (an empty list runs out to code 0 and
no output); `run` computes a result instead. `failure` makes every run reject with that code.

#### missing?

> `optional` **missing?**: `string`[]

#### results?

> `optional` **results?**: [`ProgramResult`](../../index/interfaces/ProgramResult.md)[]

#### run?

> `optional` **run?**: (`name`, `args`, `options`) => [`ProgramResult`](../../index/interfaces/ProgramResult.md) \| `Promise`\<[`ProgramResult`](../../index/interfaces/ProgramResult.md)\>

##### Parameters

###### name

`string`

###### args

`string`[]

###### options

[`ProgramRunOptions`](../../index/interfaces/ProgramRunOptions.md) \| `undefined`

##### Returns

[`ProgramResult`](../../index/interfaces/ProgramResult.md) \| `Promise`\<[`ProgramResult`](../../index/interfaces/ProgramResult.md)\>

#### failure?

> `optional` **failure?**: `string`

***

### obsidianDailyNotes?

> `optional` **obsidianDailyNotes?**: [`ObsidianDailyNotes`](../../index/interfaces/ObsidianDailyNotes.md) \| `null`

Defined in: [testing.ts:321](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L321)

What `api.workspace.obsidianDailyNotes` resolves; null (the default) means the project has none.

***

### text?

> `optional` **text?**: `string` \| `null`

Defined in: [testing.ts:323](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L323)

The open document's text; null (the default) means no document.

***

### openPath?

> `optional` **openPath?**: `string`

Defined in: [testing.ts:325](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L325)

The API path of the open document, for `vault.process`.

***

### files?

> `optional` **files?**: `Record`\<`string`, `string`\>

Defined in: [testing.ts:327](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L327)

Closed files by API path, for `vault.process`.

***

### binaryFiles?

> `optional` **binaryFiles?**: `Record`\<`string`, `Uint8Array`\<`ArrayBufferLike`\>\>

Defined in: [testing.ts:329](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L329)

Image files' bytes by API path, for `vault.readFile` (Story 9.19).

***

### remoteAllowed?

> `optional` **remoteAllowed?**: `boolean`

Defined in: [testing.ts:331](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L331)

Whether `resources.imageSource` lets remote images through (default false).

***

### imageFailure?

> `optional` **imageFailure?**: `string` \| `null`

Defined in: [testing.ts:336](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L336)

Makes `vault.saveImage` reject with this code (e.g. `vault/not-image`) instead of saving.
`setImageFailure` changes it later.

***

### settings?

> `optional` **settings?**: `Record`\<`string`, [`SettingValue`](../../index/type-aliases/SettingValue.md)\>

Defined in: [testing.ts:338](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L338)

Setting values by ID, standing in for what the writer set (FR-44).

***

### project?

> `optional` **project?**: [`WorkspaceProject`](../../index/interfaces/WorkspaceProject.md) \| `null`

Defined in: [testing.ts:340](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L340)

The open project for `workspace.current()`; null (the default) means nothing is open.

***

### projectType?

> `optional` **projectType?**: [`ResolvedProjectType`](../../index/interfaces/ResolvedProjectType.md) \| `null`

Defined in: [testing.ts:342](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L342)

What `workspace.projectType()` answers (Story 7.4); null (the default) means no type.

***

### replies?

> `optional` **replies?**: (`string` \| `string`[])[]

Defined in: [testing.ts:348](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L348)

What `api.providers` answers, one entry per call in order (the last repeats). A string is the
whole reply, an array its pieces. An empty list (the default) has no provider: each call
rejects `provider/none`.

***

### slowModel?

> `optional` **slowModel?**: `boolean`

Defined in: [testing.ts:354](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L354)

When true, each `api.providers` call is slow: it waits until its `signal` aborts (it then
rejects `canceled`) or the test calls `releaseModel()`, which lets every waiting call answer
from `replies`. For testing a plugin that cancels a pending call (Story 67.5).

***

### imageReplies?

> `optional` **imageReplies?**: (`"ok"` \| \{ `code`: `string`; `message`: `string`; \})[]

Defined in: [testing.ts:360](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L360)

What `api.providers.image` answers, one entry per call in order (the last repeats): the
number of pictures is the request's `count`, each a tiny PNG whose first byte after the
signature is the entry's index. An empty list (the default) has no image provider.

***

### sourceFolders?

> `optional` **sourceFolders?**: `object`[]

Defined in: [testing.ts:366](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L366)

The folders the writer would pick for `api.sources.pickFolder`, in order: a name and its
files (text by relative path). Once they are used up the pick is canceled. `api.sources`
needs the manifest's `needs` to include `sourceFolders`, as the kernel does (Story 27.1).

#### name

> **name**: `string`

#### files

> **files**: `Record`\<`string`, `string`\>

#### markers?

> `optional` **markers?**: `string`[]

#### modified?

> `optional` **modified?**: `Record`\<`string`, `number`\>

Modified times (ms since the epoch) by relative path; 0 when a path is not listed (0.88.0).

***

### projectSourceFolders?

> `optional` **projectSourceFolders?**: `object`[]

Defined in: [testing.ts:380](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L380)

Folders the open project already lists in its `.veneer/sources.json` (0.108.0), as ids
`psrc-1`, `psrc-2`, and so on. `allowed: false` (the default is true) is a folder this Mac has
not allowed: `folders()` lists it with `allowed: false`, and reads reject `sources/not-allowed`
until `api.sources.allow(id)` answers true. `allowAnswers` is what that question gets, in
order (the last repeats; the default is allow).

#### name

> **name**: `string`

#### files

> **files**: `Record`\<`string`, `string`\>

#### markers?

> `optional` **markers?**: `string`[]

#### allowed?

> `optional` **allowed?**: `boolean`

***

### allowAnswers?

> `optional` **allowAnswers?**: `boolean`[]

Defined in: [testing.ts:386](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L386)

***

### projectOpen?

> `optional` **projectOpen?**: `boolean`

Defined in: [testing.ts:388](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L388)

False when no project is open: `pickFolder(label, { scope: 'project' })` rejects `sources/no-project`. Default true.

***

### aiFeatures?

> `optional` **aiFeatures?**: `boolean`

Defined in: [testing.ts:390](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L390)

Whether AI features are on (default true). Off, `api.providers` rejects `ai/off` and `api.ai.enabled()` is false.

***

### providerFailure?

> `optional` **providerFailure?**: \{ `code`: `string`; `message`: `string`; \} \| `null`

Defined in: [testing.ts:392](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L392)

Makes `api.providers` calls reject with this code and sentence instead of answering.

***

### netReplies?

> `optional` **netReplies?**: (`string` \| `Partial`\<[`NetResponse`](../../index/interfaces/NetResponse.md)\>)[]

Defined in: [testing.ts:398](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L398)

What `api.net.fetch` answers, one entry per call in order (the last repeats). A string is the
body of a 200 answer. An empty list (the default) has no network: each call rejects `offline`.
The fake does not gate by tool: the real host refuses read-only tools and asks the writer.

***

### netPermission?

> `optional` **netPermission?**: [`NetAccess`](../../index/type-aliases/NetAccess.md) \| `Record`\<`string`, [`NetAccess`](../../index/type-aliases/NetAccess.md)\>

Defined in: [testing.ts:405](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/testing.ts#L405)

What `api.net.permission` answers (default `'allowed'`): one answer for every address, or a
map from host (`example.com` or `localhost:8080`) to an answer; an address not in the map is
`'allowed'`. `requestAccess` also answers `'unresolved'` and `'offline'`; `permission` reports
those as `'blocked'`.
