# Interface: PluginManifest

Defined in: [index.ts:4015](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4015)

`manifest.json` (AD-5).

## Properties

### id

> **id**: `string`

Defined in: [index.ts:4017](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4017)

Lowercase-hyphen, e.g. `word-count`.

***

### name

> **name**: `string`

Defined in: [index.ts:4019](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4019)

Display name, used in notices ("<name> failed to load: ...").

***

### version

> **version**: `string`

Defined in: [index.ts:4020](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4020)

***

### apiVersion

> **apiVersion**: `string`

Defined in: [index.ts:4022](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4022)

The API versions this plugin accepts: `^x.y.z` or an exact `x.y.z`.

***

### main?

> `optional` **main?**: `string`

Defined in: [index.ts:4029](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4029)

Entry module path, relative to the plugin folder. Bundled plugins must use `index.ts`: the
composition root (`src/renderer/plugins.ts`) globs only that file. Optional only for a
package that contributes nothing but `themes` and `colors` (Epic 19, 0.48.0): such a package
has no code and nothing runs.

***

### contributes

> **contributes**: [`PluginContributions`](../type-aliases/PluginContributions.md)

Defined in: [index.ts:4030](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4030)

***

### requiredProjectType?

> `optional` **requiredProjectType?**: `string` \| `string`[]

Defined in: [index.ts:4039](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4039)

A project type (`<pluginId>/<typeId>`) the open project must have, or have a type that
`extends` it, for the plugin to be active (FR-38, AD-13). Elsewhere it stays inactive and
Settings says which type it needs. A loose file has no type, so such a plugin is inactive
there; a plugin without this field works everywhere. A list of 1 to 8 IDs means any one of
them: the plugin is active when the open project is, or extends, any of the listed types
(Added in 0.70.0).

***

### featuresMarked?

> `optional` **featuresMarked?**: `boolean`

Defined in: [index.ts:4051](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4051)

Set to `true` on a plugin with `requiredProjectType` to say its commands and tools carry
their own marks: once the plugin is on, each command and tool that names no `projectType`
shows in every project (it works on any prose), and each that names one shows only there.
The plugin's panels and settings page still follow `requiredProjectType`; its project types are always offered, and its other registrations (editing modes, syntax, widgets) are live in every project, so register those only where they make sense. A manifest with `featuresMarked` and no `requiredProjectType` is refused. A host older than 0.96.0 ignores the flag and a tool's mark.
Without it, every feature inherits `requiredProjectType` as before. Added in 0.96.0.

#### Example

```ts
// manifest.json: { "id": "verse", "requiredProjectType": "verse/poetry", "featuresMarked": true }
const featuresMarked: boolean = true
```

***

### projectFolder?

> `optional` **projectFolder?**: `string`

Defined in: [index.ts:4062](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4062)

The name of a folder under `.veneer/` this plugin owns in the open project, such as `"notes"`
for `.veneer/notes/`. It opens `api.projectFolder`: JSON files at relative paths that may hold
`/`. A lowercase-hyphen name up to 32 characters; names Veneer keeps itself (`data`,
`reports`, `skills`, `widgets`, `cache`, and others) are refused. Added in 0.103.0.

#### Example

```ts
// manifest.json: { "id": "notes", "projectFolder": "notes" }
const projectFolder: string = 'notes'
```

***

### description?

> `optional` **description?**: `string`

Defined in: [index.ts:4071](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4071)

One line (at most 160 characters) saying what the plugin or theme does; Settings > Plugins
and Browse show it under the name. Added in 0.58.0.

#### Example

```ts
// manifest.json: { "id": "notes", "name": "Notes", "description": "Daily notes with a calendar." }
const description: string = 'Daily notes with a calendar.'
```

***

### activationEvents?

> `optional` **activationEvents?**: `` `${string}:${string}` ``[]

Defined in: [index.ts:4073](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4073)

Events that activate the plugin before first use of a contribution.

***

### needs?

> `optional` **needs?**: `string`[]

Defined in: [index.ts:4075](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4075)

Declared capabilities. Recorded, not enforced, until Epic 6.

***

### ai?

> `optional` **ai?**: [`PluginAiLevel`](../type-aliases/PluginAiLevel.md)

Defined in: [index.ts:4082](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4082)

How much the plugin depends on an AI model. `none` has no AI contribution; `optional` has
some, which are hidden while AI features are off; `required` is useless without AI and does
not load while it is off. When absent it is derived: `optional` if any contribution sets
`usesAI`, a tool sets `needsProvider`, or the plugin bundles skills, otherwise `none`.

***

### speech?

> `optional` **speech?**: [`PluginSpeechDeclaration`](PluginSpeechDeclaration.md)

Defined in: [index.ts:4094](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4094)

Declares that the plugin listens to the writer through `api.speech`. `reason` is one sentence
(1 to 120 characters) the plugin's details page shows beside "Uses the microphone". Without
it, `api.speech.listen` rejects `plugin/undeclared-contribution`. Since 0.79.0 a plugin that
reads the document aloud declares `reads: true` (see `PluginSpeechDeclaration`); either form
makes the Speech page in Settings show while the plugin is on. Added in 0.67.0.

#### Example

```ts
// manifest.json: { "id": "speak", "speech": { "reason": "To turn what you say into text." } }
const speech: PluginManifest['speech'] = { reason: 'To turn what you say into text.' }
```

***

### programs?

> `optional` **programs?**: [`ProgramDeclaration`](ProgramDeclaration.md)[]

Defined in: [index.ts:4105](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4105)

Declares the programs the plugin runs through `api.programs` (up to 8). `name` is a bare
program name (no path), `reason` one sentence (1 to 120 characters) the details page shows as
"Runs <name> on this Mac: <reason>". A program not listed here rejects
`plugin/undeclared-contribution`. Added in 0.68.0.

#### Example

```ts
// manifest.json: { "id": "git", "programs": [{ "name": "git", "reason": "To commit this project." }] }
const programs: PluginManifest['programs'] = [{ name: 'git', reason: 'To commit this project.' }]
```

***

### documentTypes?

> `optional` **documentTypes?**: [`DocumentTypeDeclaration`](DocumentTypeDeclaration.md)[]

Defined in: [index.ts:4122](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4122)

Declares file types the plugin makes into documents (up to 4). A file with a declared
`extension` opens like a markdown file: plain text, saved by the same atomic write (line
endings, BOM, and encoding kept), changed only through editor transactions while open,
searched, and counted. Front matter and live preview do not apply to it. With the plugin
switched off the file still opens, as plain text. `extension` is lowercase letters and digits
(never `md`, `markdown`, an image, or a code or data type); `name` is a short label. Pair it
with an editing mode that lists the extension in `extensions`. Added in 0.69.0. With
`markdown: true` (0.72.0) the type opens as a markdown document instead: live preview, front
matter, links, and the selection box all work, and the plugin's syntax contributions apply;
with the plugin switched off it opens as plain text.

#### Example

```ts
// manifest.json: { "id": "script", "documentTypes": [{ "extension": "fountain", "name": "Screenplay" }] }
const documentTypes: PluginManifest['documentTypes'] = [{ extension: 'fountain', name: 'Screenplay' }]
```

***

### fileKinds?

> `optional` **fileKinds?**: `string`[]

Defined in: [index.ts:4134](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L4134)

File kinds the plugin works with (up to 16 lowercase extensions, no dot): the Files panel
lists files of these kinds while the plugin is switched on. `md`, `markdown`, and the image
extensions are refused (always listed); data and document kinds such as `docx`, `csv`, `json`,
`pdf`, and `epub` are allowed. A `documentTypes` extension counts without being repeated.
Added in 0.76.0.

#### Example

```ts
// manifest.json: { "id": "docx-revisions", "fileKinds": ["docx"] }
const fileKinds: PluginManifest['fileKinds'] = ['docx']
```
