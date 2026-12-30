import { parse as parseYamlText, stringify as stringifyYamlValue, YAMLParseError } from 'yaml'
import { Marked } from 'marked'

/**
 * `@veneer/api`: the public plugin API and the only module a plugin imports (AD-3).
 *
 * A plugin is a folder holding `manifest.json` and one ESM entry that exports `onload(api)`
 * and, optionally, `onunload()` (AD-5). The manifest is the only source of contribution
 * metadata; code attaches handlers by contribution ID. Plugins get no notice or modal API:
 * plugin-facing UI is host-drawn (AD-4).
 *
 * Seeded in Story 1.2; Story 1.3 adds `EditorHost`; Story 1.7 adds `EditorHost.applyResult`, the
 * `api.editor` facade, and `api.vault.process` (AD-8, AD-18); Story 1.8 adds `api.resources`
 * (AD-16); Story 1.10 adds `api.vault.saveImage` (FR-62); Story 1.11 adds editing modes
 * (`contributes.editingModes`, `api.editor.registerMode`, `EditorHost.setMode`; FR-12, AD-7);
 * Story 2.3 adds declared settings (`contributes.settings`, `api.settings`; FR-44, FR-26);
 * Story 2.4 adds side-panel surfaces (`contributes.surfaces`, `api.surfaces`; FR-7, AD-4, AD-15)
 * and bumps the API to 0.3.0; Story 2.6 adds offered top-bar buttons (`contributes.topBarButtons`;
 * FR-53, AD-15), additive, so 0.3.1. Story 2.7 adds `api.vault.list`, `api.workspace`, the
 * `document:opened` event, group rows and an empty state on item views, `api.surfaces.onAction`
 * and `onRefresh`, and palette providers (`contributes.paletteProviders`, `api.palette`; FR-10,
 * UX-DR10, UX-DR15), so 0.4.0. Story 2.8 adds `api.vault.create/createFolder/rename/trash`,
 * rename participants (`api.vault.onRename`), the `vault:created/renamed/trashed` events, image
 * entries in `vault.list`, row actions on surfaces (`SurfaceContribution.rowActions`,
 * `ViewItem.kind`, `api.surfaces.onRowAction/beginRowAction`), and `ViewItem.opens` (FR-10,
 * AD-4, AD-8, AD-17), and Story 2.9 adds EditorHost find/replace (FR-59), so 0.6.0. Story 2.10
 * adds project search (`api.vault.search`, `findInText`), opening a document with a selection
 * (`api.workspace.open(path, { select })`, `EditorHost.select`), a kernel-drawn input on item
 * views (`ItemsView.input`, `api.surfaces.onInput`), row details with marks, a view note, and
 * `api.surfaces.show` (FR-59, AD-4, AD-17), so 0.7.0. Story 2.11 adds editor change and selection
 * listeners (`api.editor.onChanged`, `onSelectionChanged`) and indented list rows
 * (`ViewItem.depth`) for the Outline (UX-DR10, AD-3, AD-4), so 0.8.0. Story 4.1 adds selection-box
 * tools (`contributes.tools`, `api.tools.handle`, `ToolResult`; FR-23, AD-10), so 0.9.0. Story 4.2 adds
 * `EditorHost.coordsAtPos` for the selection pill (FR-14, AD-18), so 0.10.0. Story 4.3 adds
 * `EditorHost.setHighlight`/`clearHighlight` for the selection card (UX-DR12), so 0.11.0. Story 5.5 adds
 * `api.providers` (`complete`, `stream`; FR-34, AD-11), so 0.12.0. Story 5.6 adds the optional `report`
 * argument to `ToolHandler`, for options that arrive while a tool runs (FR-39), so 0.13.0. Story 6.7 adds `contributes.keybindings`, keys a plugin suggests and the writer accepts
 * in Settings (FR-27, AD-5), so 0.14.0. Story 7.6 adds `api.vault.read`, a document's text as of its last save (FR-55), so 0.15.0. Story 7.4 adds `contributes.projectTypes` and `api.workspace.projectType()` (FR-36, FR-37,
 * AD-13), so 0.16.0. Story 7.5 adds the manifest's `requiredProjectType` (FR-38, AD-13), so 0.17.0. Story 8.3 adds `contributes.themes` (a light and dark pair of color values; FR-45, AD-5), so 0.18.0. Story 8.4 adds `contributes.colors` (a plugin's own color tokens, `--vnp-<pluginId>-<token>`; FR-57), so 0.19.0. Story 6.8 adds `api.net.fetch`, a plugin's only way onto the network (FR-51, AD-6), so 0.20.0. A setting's optional `category` (a page for it in Settings, FR-44), so 0.23.0. Story 9.4 adds fenced-block renderers (`contributes.blockRenderers`, `api.editor.registerBlockRenderer`, `EditorHost.setBlockRenderers`; AD-19), so 0.22.0. Story 9.5 adds the syntax color tokens and code themes (`ThemeContribution.scope: 'code'`; AD-19), so 0.23.0. Story 9.6 adds `api.resources.sanitizeSvg` and the `svg` block result (AD-16, AD-19), so 0.24.0. Story 9.8 adds `api.secrets`, `api.export`, binary and multipart `api.net.fetch` bodies, and network use from commands and events, so 0.25.0. Story 9.15 adds `wordDiff`, a word-by-word diff for compare views, so 0.26.0. Story 9.13 adds `api.history` and `history:saved` (AD-20), so 0.27.0. Story 9.14 adds branches, tags, merge, `commitOn`, and `history:switched`, so 0.28.0. Story 9.18 adds `remotes`, `setRemote`, and `sync`, so 0.29.0. Story 9.19 adds `vault.saveNow`, `vault.readFile`, and `splitFrontmatter`, so 0.30.0. Story 9.22 adds modal surfaces, the `split` view, and `surfaces.close`, so 0.31.0. Story 9.23 adds wide panels (`SurfaceContribution.width`), card layout (`ItemsView.layout`, `ViewItem.image`), and `surfaces.show(id, { focus })`, so 0.32.0. Story 9.24 adds reorderable lists (`ItemsView.reorderable`, `surfaces.onReorder`), so 0.33.0. Story 9.25 adds the `form` view (`FormView`, `surfaces.onFormChange`, `surfaces.onFormSubmit`), so 0.34.0. Story 9.26 adds `api.projectData` and its change event (first named `projectData:changed`), so 0.35.0. Story 9.27 adds `api.vault.query` and `api.vault.backlinks`, the project index made readable, so 0.36.0. Story 9.20 adds `api.notify`, a limited, kernel-drawn notice a plugin may request (AD-21), so 0.37.0. Story 9.16 adds the `diff` view (`DiffView`, `surfaces.onDiffAction`), so 0.38.0. Story 9.17 adds `api.editor.setMarks` and `onMarkClick`, marks on the text in the page (`Mark`, `EditorHost.setMarks`), so 0.39.0. The project-data change event is renamed `project-data:changed`, so a plugin can list it in `activationEvents`, so 0.40.0. Story 11.2 adds `api.clipboard`, the system clipboard through main (AD-6), so 0.41.0. Story 11.8 adds `api.workspace.pickGrid`, a kernel-drawn rows-by-columns picker (AD-4), so 0.44.0.  Epic 13 adds the `open` tool Result (Story 13.2), `api.vault.saveAttachment` and `api.vault.copy` (13.4, 13.5), and an optional form-field action (13.3), so 0.45.0. Epic 17 adds `api.clipboard.writePath`, the `none` row-action input, and `contributes.rowActions` (Story 17.1), `api.vault.onImageDestination` (Story 17.2), and `SurfaceContribution.stayOpenOnOpen` (Story 17.4), `api.workspace.textReplacements` and `SettingContribution.macOnly` (Story 17.8), so 0.46.0. Epic 18 adds `api.workspace.reveal`, `api.workspace.openFolder`, `WorkspaceOpenOptions.newWindow` (Story 18.1), `api.vault.search`'s `folder` option (18.2), and `keywords` on commands and tools (18.4), so 0.47.0. Epic 19 makes `main` optional for a package that only contributes themes and colors, and adds `ThemeContribution.fonts` and `codeTheme` (Story 19.1), so 0.48.0. Epic 20 adds `DocumentTemplate`, `api.workspace.createFromTemplate` and `pick`, `folders`, `detect`, and the `choice` field kind (Stories 20.3 to 20.6), and starts with `SurfaceContribution.scope` (`project` or `file`), which sets a panel's default side when it names no `side` (Story 20.1), and `ProjectTypeContribution.homePanel` (Story 20.2), so 0.49.0. Epic 21 adds `PluginCompletion.role` and `ProviderRole` (Story 21.8), so 0.50.0. Epic 22 adds `contributes.syntax`, `api.editor.onRenderSyntax`, `onSyntaxClick`, `EditorHost.setSyntax` (Story 22.4) and the wikilink helpers `parseWikiInner`, `createWikiResolver`, `wikiTargetFor` (Story 22.3), so 0.51.0. Epic 25 adds `ResultGroup`, the `groups` and `more` fields of the `replace` Result, `ToolInput.more`, and `ToolContribution.canAskModel` (Stories 25.2 and 25.3), so 0.52.0. Epic 26 adds `api.providers.image`, `PluginImageRequest`, and `PluginImages` (Story 26.1), so 0.53.0. Epic 27 adds `api.sources` (read-only folders the writer grants a plugin, Story 27.1), `contributes.modelTools` with `api.ai.onModelTool` (Story 27.2), and `api.workspace.openExternal` (Story 27.3), so 0.54.0. Epic 28 (lazy pages, sounds, page looks, typing pulses) is 0.55.0. Epic 29 adds richer cards (`ViewItem.synopsis`, `cardLabel`, `tags`, `editable`, `api.surfaces.onItemEdit`; Story 29.1) and `ProjectTypeContribution.cards` (Story 29.4), so 0.56.0. Epic 31 adds `contributes.help` (`HelpContribution`, Story 31.1), so 0.57.0. Epic 32 adds `SurfaceContribution.projectType` (Story 32.1) and `PluginManifest.description` (Story 32.3), so 0.58.0. Epic 33 adds `api.chat` (`open`, `onSessionEnded`; Story 33.6) and `ProjectTypeContribution.chatTranscripts`, so 0.59.0. Epic 35 adds `api.plugins` (`list` and `manifest`, `PluginSummary`; Story 35.1), so 0.60.0. Epic 41 adds `api.net.permission`, the `signal` of `api.sources.search`, `ItemsView.noteAction`, and `ProjectTypeContribution.base` (Story 41.2), so 0.61.0. Epic 44 adds sealed secrets (`contributes.secrets`, `NetRequest.secretHeaders`, `api.secrets.has` and `prompt`; Story 44.1), keys a plugin can use but never read, so 0.62.0. Epic 45 adds `ViewItem.hideActions` and `ItemsView.rootHideActions` (row actions a row does not offer right now) and `VaultQueryEntry.modified` (Story 45.5), so 0.63.0. Epic 46 adds `api.vault.order`, `setOrder`, `orders`, and `vault:order-changed` (the project owns document order; Story 46.1), card groups (`ViewItem.group` and `children` in a cards `ItemsView`) and the `read` view (`ReadView`, Story 46.2), `CreateFromTemplateOptions.folder` (Story 46.2), and `contributes.promptContext` with `api.ai.onPromptContext` (Story 46.3), so 0.64.0. Epic 48 adds `TypingDetail` and `NEAR_LINE_END_CHARS`, the second argument of `api.editor.onTyping` (`nearLineEnd`, Story 48.4), so 0.65.0. Epic 49 adds `ProjectTypeContribution.keepFromModels` (files a project type keeps from every model, including the project chat; Story 49.1), so 0.66.0. Epic 50 adds `api.speech` (`status`, `listen`; speech to text on this Mac, Story 50.4) and `PluginManifest.speech`, so 0.67.0. Epic 51 adds `api.programs` (`available`, `run`; run the programs the writer has installed, Story 51.1) and `PluginManifest.programs`, so 0.68.0. Story 51.2 adds `api.vault.readText`, `parseYaml`, `stringifyYaml` and `api.yaml`, `api.workspace.setFieldSuggestions` and `onFieldSuggestionsChanged`, `FormField.suggestions`, and `FrontmatterField.suggestions`, still 0.68.0. Story 53.1 adds `PluginManifest.documentTypes` (a plugin's own file type opens as a document) and `EditingModeContribution.extensions` (a mode that applies to those files only), so 0.69.0. Story 53.3 adds `api.editor.setTextStyles`, `TextStyle`, and `EditorHost.setTextStyles` (a plugin's editing mode styles lines and text from a closed vocabulary), still 0.69.0. Story 53.4 adds `api.editor.onKey` and `onComplete` (`KeyEdit`, `CompletionList`, `EditorHost.setInputHooks`: a plugin's editing mode answers Enter and Tab with an edit as data, and offers a kernel-drawn completion popup), still 0.69.0. Story 53.5 adds `api.editor.setStatus` (one host-drawn readout line at the foot of the page, such as a page count) and `cleanStatus`, still 0.69.0. Story 53.8 adds `api.export.exportPdf`, `PdfExport`, and `PdfFont` (a PDF drawn from a plugin's HTML in a hidden window with no scripts and no network, saved where the writer picks), still 0.69.0. Story 58.1 lets `PluginManifest.requiredProjectType` be a list of types (any one will do) and adds `ViewItem.button` (a row the kernel draws as a small button) and `ViewItem.meter` (a fill bar the kernel draws under the row's text), so 0.70.0. Story 58.10 adds `FormView.noteAction` (a button the kernel draws above a form's fields), still 0.70.0. Story 54.1 adds `api.compile` (`join`, `toDocx`; the shared join-in-order compile and Word writer), `joinDocuments`, `markdownToDocx`, and lets `api.vault.readText` read `.bib`, `.bibtex`, and `.csl` files, so 0.71.0. Story 54.4 asks `api.editor.onComplete` handlers in markdown notes too (a project type's plugin completes citations), still 0.71.0. Story 54.6 lets `api.vault.readFile` read an `.epub` and a `.pdf` a program wrote into the project, and raises the argument cap of `api.programs.run` to 128,000 characters (a long pandoc command line), still 0.71.0. Story 55.1 adds `api.vault.writeText` (a small config file, such as a JSON or YAML file, written atomically inside the project) and the manifest's `documentTypes[].markdown` (a declared extension opens as a markdown document), so 0.72.0. Story 55.3 lets `api.vault.readText` read a Docusaurus `sidebars` file (read-only), still 0.72.0. Story 57.1 adds `NetRequest.redirect` (`'manual'` hands back a 3xx with its `location`), `NetResponse.url` and `redirected`, and `api.net.requestAccess` (one question for many sites; its answers add `unresolved` and `offline`, the `NetAccess` type), so 0.73.0. The Epic 55 review adds `SurfaceContribution.acceptsFolderDrops` (a tree that takes a row dropped on a folder), still 0.73.0. Story 56.3 adds `renderMarkdownHtml` and `api.markdown.renderHtml` (markdown to safe HTML, raw HTML escaped, for an email preview or a copy for paste), so 0.74.0. Story 59.3 adds `extensions` on `SurfaceContribution` and `CommandContribution` (a panel or command shown only while a document of that type is open), so 0.75.0. Story 60.3 adds `contributes.rewriteMarks` and `api.ai.onRewriteMarks` (`RewriteMark`; marks a plugin puts on a selection box option, such as typical AI phrasing), so 0.76.0. Story 60.4 adds `PluginManifest.fileKinds`, `VaultListOptions` (`api.vault.list({ extensions, all })`), and the `plugins:changed` event, still 0.76.0. Story 62.1 adds `SecretContribution.writerHost` and `api.secrets.host` (a key for a site the writer names when entering it), `SecretContribution.form`, and `basic` on a `secretHeaders` entry, so 0.77.0. Story 63.1 adds `contributes.oauth` and `api.oauth` (`signIn`, `status`, `signOut`; sign-in to a service through the system browser, tokens kept in main) and `oauth` on a `secretHeaders` entry, so 0.78.0. Story 66.4 adds `api.speech.read` (a read-aloud handle), `readStatus`, `onReadChanged`, and `reads` and `listens` on the manifest's `speech`, so 0.79.0. Story 67.3 adds `ToolContribution.projectRules` (the kernel sends the project's rules files to a tool's model calls unless the tool opts out), and Story 67.5 adds `api.editor.select` and `api.surfaces.closeSignal`, so 0.80.0. Story 74.1 adds `token: 'ghost-admin'` on a `secretHeaders` entry (main signs a short-lived Ghost Admin token from an `id:secret` key), so 0.83.0. Story 77.1 adds `contributes.contextProviders` and `api.context` (a plugin adds a block to selection-box and chat calls, reading only files it declares), and `pluginContext` on a tool, so 0.84.0. Story 77.3 adds `ContextFilesRequest.names` (read only some of the declared names), still 0.84.0. Epic 87 adds the page placement (`SurfaceSide` `'page'`, Story 87.1), `api.surfaces.setHeader` and `SurfaceHeader` (a title, a quiet detail, a switch, and actions drawn by the kernel over page and modal surfaces), and `RowActionContribution.button` (a row action also drawn as a small button on the row), so 0.85.0. Story 84.4 adds `SpeechReadOptions.skip` (ranges the reader leaves out, such as a script's cues) and `SPEECH_ERROR.badSkip`, so 0.86.0. Story 84.6 adds the `prompter` view (`PrompterView`, `PrompterBlock`; a teleprompter on a page surface the kernel scrolls), still 0.86.0. Story 85.1 adds `api.editor.setLineNotes` (`LineNote`, margin notes beside a line), `TextStyle.accent` (stress marks) and `TextStyle.tone` (syntax colors), and the `above` syntax look, so 0.87.0. Epic 90 adds `contributes.widgets` (`WidgetContribution`) and `api.widgets` (`WidgetsApi`: `setView`, `onRefresh`, `onAction`, `notify`; small panels the writer makes from a prompt, drawn as cards by the kernel), and widens `api.sources` (`SourceEntry.modified` and `size`, `SourceListOptions.files`, `api.sources.stat`, `SourceStat`), so 0.88.0. Epic 92 adds `api.speech.pronunciations`, `setPronunciation`, and `sayOnce` (the words the writer taught the read-aloud voice, kept per project, and a short phrase said with the current voice) and `SPEECH_ERROR.badWord`, so 0.89.0. Story 93.6 adds `CommandContribution.menu` (`"export"` lists the command in File > Export as well as the palette), so 0.90.0. Epic 94 adds `api.projects` (the writer's own list of projects: `list`, `add`, `addCurrent`, `addFromRecent`, `addRecent`, `remove`, `update`, `open`, `reveal`, `onChanged`), `contributes.projectSummaries` with `api.projects.registerSummary`, and `ProjectReader`, `ProjectSummary` (a plugin summarizes a project of its type through a read-only reader scoped to that one folder), so 0.91.0. Story 94.3 adds `api.projects.reports` (`ProjectReport`, `ProjectReportItem`, `ProjectCounts`: each listed project's counts and the summaries the kernel ran, for a dashboard across projects), so 0.92.0. Story 95.1 adds `CommandContribution.projectType` (a command listed only in projects of those types, so a plugin that works in two kinds of project can word each kind's commands its own way), so 0.93.0. Epic 104 adds `api.reports` (`ReportsApi`: `save`, `list`, `read`, `remove`, `removeOlder`, `listOrphans`, `onChanged`; a plugin's saved reports, a history per document kept in the project at `.veneer/reports/`; the manifest says `needs: ["reports"]`), so 0.94.0. Story 103.4 adds `api.projects.search` (a search across listed projects, `ProjectSearchHit`, `ProjectSearchOptions`, `MAX_PROJECT_SEARCH_MATCHES`) and `ProjectOpenOptions.file` (open a listed project at one of its files), so 0.95.0. Story 110.1 adds `ToolContribution.projectType` (a tool listed only in projects of those types) and `PluginManifest.featuresMarked` (a type-bound plugin's commands and tools carry their own marks and show in every project unless marked), so 0.96.0. Epic 112 adds `api.voiceEdits` (`VoiceEditsApi`: `count`, `list`; read-only access to the edits the writer kept to AI text in one voice; the manifest says `needs: ["voiceEdits"]`) and `ContextBlock.key` (a provider's own handle on what a block named, such as a voice id), so 0.97.0. Epic 98 follow-up adds `ProjectListEntry.folderName` (the folder's own name beside a project's name) and `ViewItem.secondOpinion` (`SecondOpinionOffer`: a row the kernel draws as a Second opinion button on a plugin's saved report), so 0.98.0. Story 114.1 adds `contributes.tips` (`TipContribution`: one-line tips a plugin or core brings for Show Me, Help, and the palette), so 0.99.0. Story 115.1 adds `CommandContribution.agent`, `effect`, and `args` (what a command says about itself, so the chat can run it; `CommandEffect`, `CommandArg`), so 0.100.0. Story 117.1 adds `SettingContribution.projectType` (a setting the Project level of Settings shows only in projects of those types), so 0.101.0. Story 121.1 adds `textStats`, `readingSeconds`, `speakingSeconds`, `formatDuration`, and `countWords` (the shared text numbers: words, sentences, paragraphs, longest sentence, and time to read or say them), so 0.102.0. Story 122.1 adds `PluginManifest.projectFolder` and `api.projectFolder` (`ProjectFolderApi`: `read`, `write`, `delete`, `move`, `list`; a plugin's own folder under `.veneer/` with nested JSON files, such as notes kept per document), so 0.103.0. Story 123.4 adds `ProjectTypeContribution.chatScope` (`'project'` or `'document'`: whether the project chat is one for the whole project or one for each document, as in a blog), so 0.104.0. Epic 130 adds `ViewItem.checked` and `api.surfaces.onCheck` (a checkbox the kernel draws on a row, for picking rows), so 0.105.0. Story 127.1 adds `SecretContribution.url` (the page where the writer finds the key, opened by an Open the key page button on the key prompt), so 0.106.0. Story 131.1 adds the `checklist` form field (`FormField.items`, `ChecklistItem`, `FormField.open`), `FormField.action` (a button the kernel draws under a field), and markdown files (`.md` paths holding text) in `api.projectFolder`, so 0.107.0. Epic 135 adds project source folders (`SourcePickOptions.scope`, `SourceFolder.scope`, `allowed`, `missing`, `api.sources.allow`, kept in `.veneer/sources.json` and allowed once per Mac) and `CommandContribution.menu: "settings"`, so 0.108.0. Epic 128 adds `api.snapshots` (`list`, `read`; a document's last seven days of kept copies, read only), `Mark.removed` (text the writer removed, drawn struck through at a spot on the page), and `CompileDocxOptions.tracked` (Word tracked insertions and deletions), so 0.109.0. Story 139.1 adds `Mark.strong` (the chosen mark among several, drawn deeper), so 0.110.0. Story 139.3b adds `SurfaceContribution.staysOpen` (a panel that clicking and typing in the page do not close) and the skill header `veneer-writes: never`, still 0.110.0. Story 147.2 adds `CommandContribution.projectMenu` (`ProjectMenuPlace`: the kinds of project whose menu a command belongs in, its group, its order, whether it is one of the few on the panel, and a short button label), `ProjectTypeContribution.menuName`, and `SurfaceContribution.mainPanel` (`MainPanel`: which panel is a project's own, so the kernel draws its buttons there), so 0.111.0. Story 152.1 lets a plugin's Help chapter show the PNG pictures in its own `images/` folder (`HelpContribution`), so 0.112.0.
 */

/** The running API version. A manifest's `apiVersion` must accept it (AD-5: Compatibility). */
export const API_VERSION = '0.112.0'

/** Plugin IDs are lowercase-hyphen, e.g. `word-count` (spine: naming). */
export const PLUGIN_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** Returned by every registration and subscription; the kernel disposes them all on disable. */
export interface Disposable {
  dispose(): void
}

/** Typed rejection shape for every API and IPC failure (spine: Errors convention). */
export interface VeneerError {
  code: string
  message: string
  pluginId?: string
}

/**
 * Makes the error every part of Veneer rejects with: a `code` such as `my-plugin/no-notes`, a plain message, and optionally the plugin it concerns.
 *
 * @example
 * ```ts
 * throw veneerError('my-plugin/no-notes', 'There are no notes to export.', 'my-plugin')
 * ```
 */
export function veneerError(code: string, message: string, pluginId?: string): VeneerError {
  return pluginId === undefined ? { code, message } : { code, message, pluginId }
}

/**
 * Tells whether a caught value is a `VeneerError`, so its `code` can be read safely.
 *
 * @example
 * ```ts
 * try {
 *   await api.vault.read('missing.md')
 * } catch (err) {
 *   if (isVeneerError(err) && err.code === 'vault/read-failed') console.log('No such file')
 * }
 * ```
 */
export function isVeneerError(value: unknown): value is VeneerError {
  if (typeof value !== 'object' || value === null) return false
  const v = value as Record<string, unknown>
  return (
    typeof v.code === 'string' &&
    typeof v.message === 'string' &&
    (v.pluginId === undefined || typeof v.pluginId === 'string')
  )
}

/** Event names are `domain:past-verb`, e.g. `vault:saved`, `window:focused` (spine: naming). */
export type EventName = `${string}:${string}`

/** Every event carries its name in `type`; payload fields sit beside it. */
export interface VeneerEvent {
  readonly type: EventName
}

/**
 * Emitted after a document save resolves (AD-8). `path` is the API path: project-relative with
 * `/` for a project file, absolute for a loose one. `content` is the saved text (`\n` endings).
 */
export interface VaultSavedEvent extends VeneerEvent {
  readonly type: 'vault:saved'
  readonly path: string
  readonly content: string
}

/**
 * Emitted when a markdown file in the open project (or the open loose file) changes on disk
 * outside Veneer, e.g. by git, sync, or another editor (FR-55, Story 3.1). Veneer's own saves
 * never fire it. `path` is the API path, as in `VaultSavedEvent`. For the open document, the
 * page has already reloaded when this arrives, unless it held unsaved edits.
 */
export interface VaultChangedOutsideEvent extends VeneerEvent {
  readonly type: 'vault:changed-outside'
  readonly path: string
}

/**
 * Emitted when the project changes (FR-2, AD-14): File > Open Folder…, or opening a file that
 * belongs to another project or folder. Once per change of scope root or kind (a loose folder
 * opened as a project counts), and once more when a window loads, so a fresh renderer's
 * plugins learn the current project. `name` is the folder's base name, never a path; `kind` is
 * `project` for a project root, `loose` for a loose file's folder. Every API path after it
 * (`vault.process`, `vault:saved`) is relative to the new root, or absolute for a loose file.
 */
export interface ProjectSwitchedEvent extends VeneerEvent {
  readonly type: 'project:switched'
  readonly name: string
  readonly kind: 'project' | 'loose'
}

/**
 * Emitted when a document becomes the open one (FR-10): a Finder open, `api.workspace.open`, or
 * a window loading with a document open. `path` is the API path: project-relative with `/`, or
 * absolute for a loose file. `api.workspace.current()` already reports it when this arrives.
 */
export interface DocumentOpenedEvent extends VeneerEvent {
  readonly type: 'document:opened'
  readonly path: string
}

/**
 * Emitted when a plugin is switched on or off, installed, or removed (Story 60.4, 0.76.0), so a
 * plugin that lists files by the kinds other plugins declare (`PluginManifest.fileKinds`) can
 * list again. Carries nothing beyond the type; read `api.plugins.list()` for the new state.
 *
 * @example
 * ```ts
 * api.events.on('plugins:changed', async () => {
 *   console.log((await api.plugins.list()).filter((p) => p.enabled).length, 'plugins on')
 * })
 * ```
 */
export interface PluginsChangedEvent extends VeneerEvent {
  readonly type: 'plugins:changed'
}

/**
 * Options of `api.vault.list` (Story 60.4, 0.76.0). With none, the list is what it always was.
 *
 * @example
 * ```ts
 * const options: VaultListOptions = { extensions: ['fountain', 'docx'] }
 * ```
 */
export interface VaultListOptions {
  /**
   * File kinds to list besides markdown and images: lowercase extensions without a dot (up to
   * 64). A plugin-declared document type comes back as `file`, any other kind as `image` (a file
   * the panel shows and does not open).
   */
  extensions?: string[]
  /** True to list every file (dot-entries, symlinks, and `node_modules` folders still skipped). */
  all?: boolean
}

/**
 * One entry of `api.vault.list` (FR-10, AD-14). `path` is the API path (project-relative with `/`,
 * or absolute for a loose file); `name` is the base name with its extension (`b.md`, `notes`).
 * `file` is a markdown document; `image` is a PNG, JPEG, GIF, WebP, or SVG (Story 2.8).
 */
export interface VaultEntry {
  path: string
  name: string
  /**
   * `image` also covers `.docx` files (since 0.58.0) and, with `VaultListOptions` (0.76.0), any
   * other listed kind that is not a document: listed so it can be renamed and moved.
   */
  kind: 'file' | 'folder' | 'image'
}

/** What a rename or move did (FR-10): API paths before and after. A move is a rename. */
export interface VaultRename {
  from: string
  to: string
  kind: 'file' | 'folder'
}

/**
 * Emitted after `api.vault.create` or `createFolder` made something (FR-10). `kind` is `file`
 * for a document, `folder` for a folder.
 */
export interface VaultCreatedEvent extends VeneerEvent {
  readonly type: 'vault:created'
  readonly path: string
  readonly kind: 'file' | 'folder'
}

/**
 * Emitted after a rename or move finished (FR-10): the file or folder moved, links into it were
 * rewritten, and every rename participant ran. `kind` is `file` for a document or an image.
 */
export interface VaultRenamedEvent extends VeneerEvent, VaultRename {
  readonly type: 'vault:renamed'
}

/**
 * Emitted after the project's document order changed (Epic 46): a `setOrder`, or a rename, move,
 * or trash that the order followed. `folder` is the project-relative folder (`''` for the root).
 */
export interface VaultOrderChangedEvent extends VeneerEvent {
  readonly type: 'vault:order-changed'
  readonly folder: string
}

/** Emitted after `api.vault.trash` moved something to the OS trash (FR-10). */
export interface VaultTrashedEvent extends VeneerEvent {
  readonly type: 'vault:trashed'
  readonly path: string
  readonly kind: 'file' | 'folder'
}

/**
 * A rename participant (FR-10, AD-17): called once per rename or move, after the kernel
 * rewrote relative markdown links and image embeds, with the old and new API paths. A plugin
 * with another link syntax (wikilinks, say) rewrites its own through `api.vault.process`.
 */
export type RenameParticipant = (rename: VaultRename) => unknown

/** The open project as `api.workspace.current()` reports it: base name only, never a path. */
export interface WorkspaceProject {
  name: string
  kind: 'project' | 'loose'
}

/** What is open now (FR-10, AD-14). */
export interface WorkspaceState {
  /** The open project or loose file's folder, or null before anything opened. */
  project: WorkspaceProject | null
  /** The open document's API path, or null (none, or the untitled page before its first save). */
  document: string | null
}

/** A span of document text by offsets (`\n` line endings, no BOM). */
export interface TextRange {
  from: number
  to: number
}

/** How `api.workspace.open` opens a document (Story 2.10). */
export interface WorkspaceOpenOptions {
  /** Select this range once the document shows (origin `find`), scrolled into view. */
  select?: TextRange
  /**
   * Open the document in a window of its own (the same as opening it from Finder into a new
   * window); when a window already shows it, that window comes forward instead. `select` is
   * ignored. Added in 0.47.0.
   */
  newWindow?: boolean
}

/** Options for `api.vault.search` (Story 18.2). */
export interface VaultSearchOptions {
  /** Search only inside this project folder (an API path; `''` is the whole project). */
  folder?: string
}

/** How `api.workspace.openFolder` opens a project folder (Story 18.1). */
export interface WorkspaceOpenFolderOptions {
  /** Open it in a new window; a window that already has the project comes forward instead. */
  newWindow?: boolean
}

/**
 * One project-search hit (FR-59, Story 2.10). `from`/`to` are offsets into the document's text
 * as the editor holds it (`\n` line endings, no BOM), ready for `workspace.open`'s `select`.
 * `line` is one-based. `snippet` is the hit's line, shortened around the hit (with `…` where
 * cut) and stripped of leading whitespace; `marks` are the hit's offsets within `snippet`.
 */
export interface SearchMatch {
  from: number
  to: number
  line: number
  snippet: string
  marks: [number, number][]
}

/** One document's hits, in document order. `path` is an API path. */
export interface SearchFileResult {
  path: string
  matches: SearchMatch[]
}

/** `api.vault.search` stops after this many matches across all documents. */
export const MAX_SEARCH_MATCHES = 500
/** The longest query `api.vault.search` takes; a longer one rejects `vault/out-of-scope`. */
export const MAX_SEARCH_QUERY = 500
/** The most `keywords` a command or tool may declare, and the longest one (Story 18.4). */
export const MAX_KEYWORDS = 10
export const MAX_KEYWORD_LENGTH = 40
/** `api.vault.query` answers with at most this many documents; `limit` is capped here. */
export const MAX_QUERY_RESULTS = 2000
/** The most keys a query's `frontmatter` may name, and the longest string in a query. */
export const MAX_QUERY_KEYS = 20
export const MAX_QUERY_TEXT = 500

/** A frontmatter value a query can ask for. */
export type VaultQueryValue = string | number | boolean

/** What `api.vault.query` asks of the project index (Story 9.27). Every given condition must hold. */
export interface VaultQuery {
  /** Each key must equal the document's frontmatter value, or be in it when that value is a list. */
  frontmatter?: Record<string, VaultQueryValue>
  /** A tag the document has, from frontmatter `tags` or an inline `#tag`; case-insensitive. */
  tag?: string
  /** Keeps documents whose relative links include exactly this API path (a folder path matches nothing; `backlinks` also matches links into a folder). */
  linksTo?: string
  /** Keeps documents that this API path links to. */
  linkedFrom?: string
  /** At most this many results; default 200, capped at `MAX_QUERY_RESULTS`. */
  limit?: number
}

/** One document the index answered with. */
export interface VaultQueryEntry {
  /** The document's API path. */
  path: string
  /** Its YAML frontmatter as an object; empty without one. */
  frontmatter: Record<string, unknown>
  /** Its tags, without the `#`. */
  tags: string[]
  /** The API paths its relative links and images point to, each once. */
  links: string[]
  /** When the file was last modified, in milliseconds since the epoch; absent when unknown. */
  modified?: number
}

/** `api.vault.query`'s answer. */
export interface VaultQueryResult {
  /** Matching documents sorted by path. */
  results: VaultQueryEntry[]
  /** True when more matched than were returned. */
  truncated: boolean
}
/** How much of a hit's line a snippet keeps before the hit, and its longest length. */
const SNIPPET_BEFORE = 30
const SNIPPET_MAX = 160

/**
 * Project search's matching (FR-59), the same as the editor's find: case-insensitive, literal,
 * non-overlapping substrings over the whole text, frontmatter included. Returns at most `max`
 * hits with snippets (see `SearchMatch`). `text` must already use `\n` line endings.
 *
 * @example
 * ```ts
 * const hits = findInText('A dark and stormy night.', 'stormy')
 * console.log(hits[0].snippet)
 * ```
 */
export function findInText(text: string, query: string, max = MAX_SEARCH_MATCHES): SearchMatch[] {
  if (query === '' || max <= 0) return []
  const pattern = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'giu')
  const out: SearchMatch[] = []
  let line = 1
  let lineStart = 0
  let scanned = 0
  for (const hit of text.matchAll(pattern)) {
    const from = hit.index
    const to = from + hit[0].length
    // Lines are counted incrementally, so a large file is walked once.
    for (let i = text.indexOf('\n', scanned); i !== -1 && i < from; i = text.indexOf('\n', i + 1)) {
      line++
      lineStart = i + 1
    }
    scanned = from
    let lineEnd = text.indexOf('\n', from)
    if (lineEnd === -1) lineEnd = text.length
    let start = Math.max(lineStart, from - SNIPPET_BEFORE)
    const cut = start > lineStart
    // Indentation says nothing in a one-line snippet.
    if (!cut) while (start < from && /\s/.test(text.charAt(start))) start++
    const end = Math.min(lineEnd, Math.max(to, start + SNIPPET_MAX), start + SNIPPET_MAX * 2)
    const head = cut ? '…' : ''
    const tail = end < lineEnd ? '…' : ''
    const snippet = head + text.slice(start, end) + tail
    const markFrom = head.length + (from - start)
    const markTo = head.length + (Math.min(to, end) - start)
    out.push({ from, to, line, snippet, marks: [[markFrom, markTo]] })
    if (out.length >= max) break
  }
  return out
}

/** Frontmatter longer than this many lines is body text, as the editor treats it. */
export const FRONTMATTER_MAX_LINES = 500

/** A document cut where the editor hides its frontmatter (Story 9.19). */
export interface FrontmatterSplit {
  /** The whole leading block, `---` through the closing `---` or `...` line and its newline; `''` when there is none. */
  frontmatter: string
  /** The lines between the fences (the YAML itself), without the fences. */
  yaml: string
  /** Everything after the block. `frontmatter + body` is always the original text. */
  body: string
}

/**
 * The pieces of a wikilink (`[[note#Heading|shown text]]`) as `parseWikiInner` reads them.
 * `target` is the note name or path as written, trimmed (empty for a same-document
 * `[[#Heading]]`); `heading` and `alias` are null when absent.
 */
export interface WikiParts {
  target: string
  heading: string | null
  alias: string | null
}

/**
 * Reads the text between `[[` and `]]` into its target, heading, and alias. Pure.
 *
 * @example
 * ```ts
 * const { target, heading, alias } = parseWikiInner('chapters/one#Opening|the start')
 * console.log(target, heading, alias) // 'chapters/one' 'Opening' 'the start'
 * ```
 */
export function parseWikiInner(inner: string): WikiParts {
  const bar = inner.indexOf('|')
  const alias = bar === -1 ? null : inner.slice(bar + 1).trim()
  const left = bar === -1 ? inner : inner.slice(0, bar)
  const hash = left.indexOf('#')
  const heading = hash === -1 ? null : left.slice(hash + 1).trim()
  const target = (hash === -1 ? left : left.slice(0, hash)).trim()
  return { target, heading, alias: alias === '' ? null : alias }
}

/** Resolves a wikilink's target, written in the document at `docPath`, to a project path, or null. */
export type WikiResolver = (docPath: string | null, target: string) => string | null

const WIKI_FILE_EXT = /\.(md|markdown|png|jpe?g|gif|webp|svg|pdf)$/i
const WIKI_DOC_EXT = /\.(md|markdown)$/i
const wikiDir = (path: string): string => path.slice(0, Math.max(0, path.lastIndexOf('/')))
const wikiBase = (path: string): string => path.slice(path.lastIndexOf('/') + 1)

/**
 * A wikilink resolver over `paths` (the project's file paths, as `api.vault.list` gives them),
 * with Obsidian's rule simplified: a target with a `/` is a project-relative path (`.md` added
 * when missing); a bare name matches a file of that name anywhere, preferring the document's own
 * folder, then the shortest path, then alphabetical. Case-insensitive. Pure.
 *
 * @example
 * ```ts
 * const resolve = createWikiResolver(['notes/a.md', 'b.md', 'notes/b.md'])
 * console.log(resolve('notes/a.md', 'b')) // 'notes/b.md' (same folder wins)
 * console.log(resolve('x.md', 'b')) // 'b.md' (shortest path)
 * console.log(resolve('x.md', 'missing')) // null
 * ```
 */
export function createWikiResolver(paths: readonly string[]): WikiResolver {
  const exact = new Map<string, string>()
  const byName = new Map<string, string[]>()
  const put = (key: string, path: string): void => {
    const list = byName.get(key)
    if (list === undefined) byName.set(key, [path])
    else if (!list.includes(path)) list.push(path)
  }
  for (const p of paths) {
    exact.set(p.toLowerCase(), p)
    const base = wikiBase(p).toLowerCase()
    put(base, p)
    put(base.replace(WIKI_DOC_EXT, ''), p)
  }
  return (docPath, raw) => {
    const target = raw.trim()
    if (target === '') return docPath
    if (target.includes('/')) {
      const bare = target.replace(/^\/+/, '')
      return exact.get((WIKI_FILE_EXT.test(bare) ? bare : `${bare}.md`).toLowerCase()) ?? null
    }
    const found = byName.get(target.toLowerCase())
    if (found === undefined || found.length === 0) return null
    const dir = docPath === null ? '' : wikiDir(docPath)
    return (
      [...found].sort((a, b) => {
        const sameA = wikiDir(a) === dir ? 0 : 1
        const sameB = wikiDir(b) === dir ? 0 : 1
        if (sameA !== sameB) return sameA - sameB
        if (a.length !== b.length) return a.length - b.length
        return a < b ? -1 : a > b ? 1 : 0
      })[0] ?? null
    )
  }
}

/**
 * What to write inside `[[ ]]` to link `path` from `docPath`: the bare name when it resolves
 * back to that file, else the path. `.md` is left off unless `keepExtension`. Pure.
 *
 * @example
 * ```ts
 * const resolve = createWikiResolver(['notes/a.md', 'b.md', 'notes/b.md'])
 * console.log(wikiTargetFor('notes/a.md', 'x.md', resolve)) // 'a' (only one file is named a)
 * console.log(wikiTargetFor('notes/b.md', 'x.md', resolve)) // 'notes/b' ('b' alone would find b.md)
 * ```
 */
export function wikiTargetFor(
  path: string,
  docPath: string | null,
  resolve: WikiResolver,
  keepExtension = false
): string {
  const strip = (p: string): string => (keepExtension ? p : p.replace(WIKI_DOC_EXT, ''))
  const name = strip(wikiBase(path))
  return resolve(docPath, name) === path ? name : strip(path)
}

/** Error code `parseYaml` rejects with when the text is not valid YAML (0.68.0). */
export const YAML_ERROR = { invalid: 'yaml/invalid' } as const

/**
 * Parses YAML text (a site's `_config.yml`, a data file) to plain values: maps become objects,
 * lists arrays, and dates stay text. Pure. Bad YAML throws a `VeneerError` with code
 * `yaml/invalid` whose message names the line (`Line 3: ...`). Added in 0.68.0. Plugins that do
 * not bundle this module reach it as `api.yaml.parse`.
 *
 * @example
 * ```ts
 * const config = parseYaml('title: My Blog\ncollections:\n  series:\n    output: true\n')
 * console.log(config) // { title: 'My Blog', collections: { series: { output: true } } }
 * ```
 */
export function parseYaml(text: string): unknown {
  try {
    return parseYamlText(text, { schema: 'core', strict: false, uniqueKeys: false }) ?? null
  } catch (err) {
    const line = err instanceof YAMLParseError ? err.linePos?.[0].line : undefined
    const reason = err instanceof Error ? (err.message.split('\n')[0] ?? 'invalid') : 'invalid'
    throw veneerError(
      YAML_ERROR.invalid,
      line === undefined ? `Not valid YAML: ${reason}` : `Line ${line}: ${reason}`
    )
  }
}

/**
 * Writes a plain value (objects, arrays, strings, numbers, booleans, null) as YAML text, ending in
 * a newline. Pure. A value YAML cannot hold throws `yaml/invalid`. Added in 0.68.0. Plugins that
 * do not bundle this module reach it as `api.yaml.stringify`.
 *
 * @example
 * ```ts
 * console.log(stringifyYaml({ title: 'One', tags: ['a', 'b'] })) // 'title: One\ntags:\n  - a\n  - b\n'
 * ```
 */
export function stringifyYaml(value: unknown): string {
  try {
    return stringifyYamlValue(value)
  } catch {
    throw veneerError(YAML_ERROR.invalid, 'That value cannot be written as YAML')
  }
}

/** What `renderMarkdownHtml` can be told (0.74.0). */
export interface RenderMarkdownHtmlOptions {
  /** Turn a single line break inside a paragraph into `<br>` (default false, as in a document). */
  breaks?: boolean
}

const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}
const escapeHtmlText = (text: string): string => text.replace(/[&<>"']/g, (c) => HTML_ESCAPES[c])

const NAMED_ENTITIES: Record<string, string> = {
  colon: ':',
  tab: '\t',
  newline: '\n',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  sol: '/',
  lpar: '(',
  rpar: ')',
  nbsp: ' '
}

/** The text with the character references a browser would read in an attribute decoded. */
function decodeHtmlReferences(text: string): string {
  return text.replace(
    /&(?:#(\d{1,7});?|#[xX]([0-9a-fA-F]{1,6});?|([a-zA-Z][a-zA-Z0-9]*);)/g,
    (whole, dec, hex, name) => {
      if (dec !== undefined || hex !== undefined) {
        const code = dec !== undefined ? Number(dec) : parseInt(hex, 16)
        return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : ''
      }
      return NAMED_ENTITIES[String(name).toLowerCase()] ?? whole
    }
  )
}

/**
 * A link or image address that cannot run: no scheme (a path, `#anchor`, `?query`), or http,
 * https, mailto, or tel. The address is read the way a browser reads it: character references
 * decoded (`javascript&colon;`, `&#106;avascript:`), then control characters and spaces dropped
 * (`java<tab>script:`), then the scheme compared in lowercase against the allowlist.
 */
function safeMarkdownUrl(href: string): boolean {
  /* eslint-disable no-control-regex */
  const flat = decodeHtmlReferences(href).replace(
    /[\u0000-\u0020\u007f-\u009f\u00a0\u1680\u2000-\u200f\u2028\u2029\u202f\u205f\u3000\ufeff]/g,
    ''
  )
  /* eslint-enable no-control-regex */
  const head = /^[^/?#]*/.exec(flat)?.[0] ?? ''
  // An unknown character reference before the path could still be a colon; refuse it.
  if (/&[a-zA-Z][a-zA-Z0-9]*;/.test(head)) return false
  const colon = head.indexOf(':')
  if (colon === -1) return true
  return ['http', 'https', 'mailto', 'tel'].includes(head.slice(0, colon).toLowerCase())
}

function markdownHtmlRenderer(breaks: boolean): Marked {
  return new Marked({
    gfm: true,
    breaks,
    async: false,
    renderer: {
      // HTML a writer typed shows as text; nothing a document says becomes a tag.
      html: ({ text }) => escapeHtmlText(text),
      link(token) {
        return safeMarkdownUrl(token.href) ? false : this.parser.parseInline(token.tokens)
      },
      image(token) {
        return safeMarkdownUrl(token.href) ? false : escapeHtmlText(token.text)
      }
    }
  })
}
const markdownHtmlPlain = markdownHtmlRenderer(false)
const markdownHtmlBreaks = markdownHtmlRenderer(true)

/**
 * Markdown to HTML you can show or paste, with nothing in it that runs: the same GitHub-style
 * markdown the Read view draws (headings, lists, quotes, code, tables, links, images), but any
 * raw HTML in the text is escaped to plain text, and a link or image with an address other than
 * a path, `#anchor`, http, https, mailto, or tel is dropped to its text. Pure; it does no
 * styling (an email's inline styles are the plugin's job) and loads nothing. Strip front matter
 * first (`splitFrontmatter`). Added in 0.74.0. Plugins that do not bundle this module reach it
 * as `api.markdown.renderHtml`.
 *
 * @example
 * ```ts
 * const html = renderMarkdownHtml('# Hello\n\nSee [the shed](https://example.com/shed).\n')
 * console.log(html) // '<h1>Hello</h1>\n<p>See <a href="https://example.com/shed">the shed</a>.</p>\n'
 * ```
 */
export function renderMarkdownHtml(
  markdown: string,
  options: RenderMarkdownHtmlOptions = {}
): string {
  const renderer = options.breaks === true ? markdownHtmlBreaks : markdownHtmlPlain
  return renderer.parse(markdown) as string
}

/** Most values `api.workspace.setFieldSuggestions` takes at once. Added in 0.68.0. */
export const MAX_FIELD_SUGGESTIONS = 500
/** Longest suggested value, in characters. Added in 0.68.0. */
export const MAX_FIELD_SUGGESTION_LENGTH = 80

/**
 * Checks and cleans a list for `api.workspace.setFieldSuggestions`: each value trimmed, empty and
 * repeated ones dropped, in order. Throws `workspace/bad-suggestions` when `values` is not a list
 * of strings, has more than `MAX_FIELD_SUGGESTIONS` left, or a value is longer than
 * `MAX_FIELD_SUGGESTION_LENGTH` characters. Pure. Added in 0.68.0.
 *
 * @example
 * ```ts
 * const clean = cleanFieldSuggestions(['writing', ' writing ', 'craft', ''])
 * console.log(clean) // ['writing', 'craft']
 * ```
 */
export function cleanFieldSuggestions(values: unknown): string[] {
  if (!Array.isArray(values) || values.some((v) => typeof v !== 'string')) {
    throw veneerError(WORKSPACE_ERROR.badSuggestions, 'Suggestions must be a list of strings')
  }
  const seen = new Set<string>()
  for (const value of values as string[]) {
    const trimmed = value.trim()
    if (trimmed === '') continue
    if (trimmed.length > MAX_FIELD_SUGGESTION_LENGTH) {
      throw veneerError(
        WORKSPACE_ERROR.badSuggestions,
        `A suggestion can be at most ${MAX_FIELD_SUGGESTION_LENGTH} characters`
      )
    }
    seen.add(trimmed)
  }
  if (seen.size > MAX_FIELD_SUGGESTIONS) {
    throw veneerError(
      WORKSPACE_ERROR.badSuggestions,
      `At most ${MAX_FIELD_SUGGESTIONS} suggestions can be set for a field`
    )
  }
  return [...seen]
}

/**
 * Splits a document's frontmatter from its body exactly where the editor hides it: a first line
 * of `---`, closed by a `---` or `...` line within `FRONTMATTER_MAX_LINES` lines. Anything else
 * is all body. Pure; it never changes a byte, so joining the parts gives the text back. `text`
 * should use `\n` line endings, as `vault.read` and the editor give it.
 *
 * @example
 * ```ts
 * const { yaml, body } = splitFrontmatter('---\ntitle: One\n---\n# Chapter One\n')
 * console.log(yaml) // 'title: One\n'
 * console.log(body) // '# Chapter One\n'
 * ```
 */
export function splitFrontmatter(text: string): FrontmatterSplit {
  const none: FrontmatterSplit = { frontmatter: '', yaml: '', body: text }
  const first = text.indexOf('\n')
  if (first === -1 || text.slice(0, first).trimEnd() !== '---') return none
  let lineStart = first + 1
  for (let n = 2; n <= FRONTMATTER_MAX_LINES && lineStart <= text.length; n++) {
    const nl = text.indexOf('\n', lineStart)
    const lineEnd = nl === -1 ? text.length : nl
    const line = text.slice(lineStart, lineEnd).trimEnd()
    if (line === '---' || line === '...') {
      const end = nl === -1 ? text.length : nl + 1
      return {
        frontmatter: text.slice(0, end),
        yaml: text.slice(first + 1, lineStart),
        body: text.slice(end)
      }
    }
    if (nl === -1) break
    lineStart = nl + 1
  }
  return none
}

// ----- The shared compile (Epic 54, API 0.71.0) ---------------------------------------------

/** Error codes `api.compile` rejects with. Added in 0.71.0. */
export const COMPILE_ERROR = {
  /** `join` was given no `folders` and no `files`, or more than `MAX_COMPILE_DOCUMENTS` documents. */
  badOptions: 'compile/bad-options'
} as const

/** The most documents one `join` reads. Added in 0.71.0. */
export const MAX_COMPILE_DOCUMENTS = 2000

/**
 * What `api.compile.join` gathers. Give `folders`, `files`, or both (folders first). Added in 0.71.0.
 */
export interface CompileJoinOptions {
  /**
   * Project folders to join, each in the order the Files panel shows (a manual order, else by
   * name), never by file name alone. A folder's own documents are the book's sections (each
   * document is a chapter); a subfolder inside it is a section too, holding its documents and then
   * its own subfolders.
   */
  folders?: string[]
  /** Documents to join, in this order, each a section of its own. Added after `folders`. */
  files?: string[]
  /** Only `files-panel` exists: the order the Files panel shows. The default. */
  order?: 'files-panel'
  /**
   * `sections` (the default) puts a `#` heading before each folder section and each loose
   * document (the folder's name, or the document's front matter `title`, else its file name).
   * `none` adds no headings: a document brings its own.
   */
  headings?: 'sections' | 'none'
  /** Drop each document's front matter (the default). */
  stripFrontmatter?: boolean
  /**
   * Put this line between the documents of one folder section, on a line of its own (a scene
   * break such as `* * *`). Empty (the default) just leaves a blank line.
   */
  separator?: string
  /** Leave a document out when this returns false. */
  include?: (path: string) => boolean
}

/** One document `api.compile.join` joined. Added in 0.71.0. */
export interface CompilePart {
  path: string
  /** Its front matter `title`, else its file name without `.md`. */
  title: string
  /** Words in what was joined (headings not counted). */
  words: number
}

/** What `api.compile.join` returns. Added in 0.71.0. */
export interface CompileJoinResult {
  /** The joined markdown, ending in one newline (empty when nothing was joined). */
  markdown: string
  /** The documents that went in, in order; one with nothing but front matter is left out. */
  parts: CompilePart[]
}

/** What `joinDocuments` reads: the same three calls `api.vault` has. Added in 0.71.0. */
export interface CompileSource {
  list(): Promise<VaultEntry[]>
  order(folder: string): Promise<string[]>
  read(path: string): Promise<string>
}

/** Options for `api.compile.toDocx`. Added in 0.71.0. */
export interface CompileDocxOptions {
  /** The document's title in Word's properties. Left out, none is written. */
  title?: string
  /** A line that is exactly this becomes a centered scene break instead of reading as a list item. */
  separator?: string
  /**
   * Word tracked changes (0.109.0): the text is `markdown` as it is now, and `base` is the earlier
   * version it is compared with. Every word only in `markdown` is written as a tracked insertion
   * (`w:ins`) and every word only in `base` as a tracked deletion (`w:del`), by `author` on `date`
   * (an ISO time; left out, now), so an editor in Word accepts or rejects each one. To leave a
   * change out of the tracking (one the writer settled), apply it to `base`. A front matter block
   * is left out of both texts. Code blocks and scene breaks carry no tracking.
   */
  tracked?: { base: string; author: string; date?: string }
}

/**
 * Join documents into one markdown text the way `api.compile.join` does, over any `source`. The
 * kernel and `createFakeHost` call it; a plugin has no need to, but it lets a test join a made-up
 * project. Rejects `compile/bad-options` with nothing to join. Added in 0.71.0.
 *
 * @example
 * ```ts
 * const docs = new Map([['Chapters/one.md', '---\ntitle: One\n---\nHello world.\n']])
 * const joined = await joinDocuments(
 *   {
 *     list: async () => [{ path: 'Chapters/one.md', name: 'one.md', kind: 'file' }],
 *     order: async () => ['one.md'],
 *     read: async (path) => docs.get(path) ?? ''
 *   },
 *   { folders: ['Chapters'], headings: 'none' }
 * )
 * console.log(joined.markdown) // 'Hello world.\n'
 * ```
 */
export async function joinDocuments(
  source: CompileSource,
  options: CompileJoinOptions
): Promise<CompileJoinResult> {
  const folders = Array.isArray(options.folders) ? options.folders : []
  const files = Array.isArray(options.files) ? options.files : []
  if (folders.length === 0 && files.length === 0) {
    throw veneerError(COMPILE_ERROR.badOptions, 'Give join some folders or files')
  }
  const headings = options.headings !== 'none'
  const strip = options.stripFrontmatter !== false
  const include = typeof options.include === 'function' ? options.include : (): boolean => true
  const rawSep = typeof options.separator === 'string' ? options.separator.trim() : ''
  const between = rawSep === '' ? '\n\n' : `\n\n${rawSep}\n\n`
  const entries = folders.length > 0 ? await source.list() : []
  const kinds = new Map(entries.map((e) => [e.path, e.kind]))
  const isDoc = (n: string): boolean => /\.(md|markdown)$/i.test(n)
  const stem = (path: string): string =>
    path.slice(path.lastIndexOf('/') + 1).replace(/\.(md|markdown)$/i, '')
  const parts: CompilePart[] = []
  const sections: string[] = []
  let count = 0

  const take = async (path: string): Promise<{ title: string; body: string } | null> => {
    if (!include(path)) return null
    if (++count > MAX_COMPILE_DOCUMENTS) {
      throw veneerError(
        COMPILE_ERROR.badOptions,
        `join reads at most ${MAX_COMPILE_DOCUMENTS} documents`
      )
    }
    const text = await source.read(path)
    const split = splitFrontmatter(text)
    const fm = /^title:[ \t]*(.*)$/m.exec(split.yaml)
    const raw = fm === null ? '' : (fm[1] ?? '').trim().replace(/^(["'])(.*)\1$/, '$2')
    const title = raw === '' ? stem(path) : raw
    const body = (strip ? split.body : text).trim()
    if (body !== '') {
      parts.push({ path, title, words: split.body.split(/\s+/).filter((w) => w !== '').length })
    }
    return { title, body }
  }
  const alone = async (path: string): Promise<void> => {
    const doc = await take(path)
    if (doc === null) return
    if (headings) sections.push(`# ${doc.title}\n\n${doc.body}`.trimEnd())
    else if (doc.body !== '') sections.push(doc.body)
  }
  const walk = async (folder: string, title: string): Promise<void> => {
    const names = await source.order(folder)
    const docs: string[] = []
    for (const n of names) {
      const path = `${folder}/${n}`
      if (kinds.get(path) !== 'file' || !isDoc(n)) continue
      const doc = await take(path)
      if (doc !== null && doc.body !== '') docs.push(doc.body)
    }
    const body = docs.join(between)
    if (headings) sections.push(`# ${title}\n\n${body}`.trimEnd())
    else if (body !== '') sections.push(body)
    for (const n of names) {
      if (kinds.get(`${folder}/${n}`) === 'folder') await walk(`${folder}/${n}`, n)
    }
  }
  for (const root of folders) {
    const base = root.replace(/\/+$/, '')
    for (const n of await source.order(base)) {
      const path = base === '' ? n : `${base}/${n}`
      const kind = kinds.get(path)
      if (kind === 'folder') await walk(path, n)
      else if (kind === 'file' && isDoc(n)) await alone(path)
    }
  }
  for (const path of files) await alone(path)
  return { markdown: sections.length === 0 ? '' : `${sections.join('\n\n')}\n`, parts }
}

type DocxBlock =
  { kind: 'p' | 'li' | 'quote' | 'code'; text: string } | { kind: 'h'; level: number; text: string }

function docxBlocks(markdown: string): DocxBlock[] {
  const blocks: DocxBlock[] = []
  let paragraph: string[] = []
  let code: string[] | null = null
  const flush = (): void => {
    if (paragraph.length > 0) blocks.push({ kind: 'p', text: paragraph.join(' ') })
    paragraph = []
  }
  const text = markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
  for (const raw of text.split(/\r?\n/)) {
    if (/^\s*```/.test(raw)) {
      if (code === null) {
        flush()
        code = []
      } else {
        blocks.push({ kind: 'code', text: code.join('\n') })
        code = null
      }
      continue
    }
    if (code !== null) {
      code.push(raw)
      continue
    }
    const heading = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(raw)
    const item = /^\s*(?:[-*+]|\d+[.)])\s+(.*)$/.exec(raw)
    const quote = /^\s*>\s?(.*)$/.exec(raw)
    if (heading !== null) {
      flush()
      blocks.push({ kind: 'h', level: (heading[1] ?? '#').length, text: heading[2] ?? '' })
    } else if (item !== null) {
      flush()
      blocks.push({ kind: 'li', text: item[1] ?? '' })
    } else if (quote !== null) {
      flush()
      blocks.push({ kind: 'quote', text: quote[1] ?? '' })
    } else if (raw.trim() === '') {
      flush()
    } else {
      paragraph.push(raw.trim())
    }
  }
  if (code !== null) blocks.push({ kind: 'code', text: (code as string[]).join('\n') })
  flush()
  return blocks
}

interface DocxRun {
  kind: 'text' | 'code' | 'bold' | 'italic'
  text: string
}

function docxInline(text: string): DocxRun[] {
  const runs: DocxRun[] = []
  const pattern = /`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\([^)]*\)/g
  let last = 0
  for (const m of text.matchAll(pattern)) {
    const at = m.index ?? 0
    if (at > last) runs.push({ kind: 'text', text: text.slice(last, at) })
    if (m[1] !== undefined) runs.push({ kind: 'code', text: m[1] })
    else if (m[2] !== undefined) runs.push({ kind: 'bold', text: m[2] })
    else if (m[3] !== undefined) runs.push({ kind: 'italic', text: m[3] })
    else runs.push({ kind: 'text', text: m[4] ?? '' })
    last = at + m[0].length
  }
  if (last < text.length) runs.push({ kind: 'text', text: text.slice(last) })
  return runs
}

/** Private-use marks that carry tracked changes through the markdown blocks of `markdownToDocx`. */
const TRACK_INS = '\uE000'
const TRACK_DEL = '\uE001'
const TRACK_END = '\uE002'
const TRACK_MARKS = /[\uE000-\uE002]/g
const TRACK_DELETED = /\uE001[^\uE002]*\uE002/g
const TRACK_INSERTED = /\uE000[^\uE002]*\uE002/g

function stripFrontmatterBlock(text: string): string {
  return text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
}

/** What `wordDiff` marks as one side of a line: block syntax stays outside the mark. */
const TRACK_LINE_PREFIX = /^(?:\s*(?:#{1,6}[ \t]+|[-*+][ \t]+|\d+[.)][ \t]+|>[ \t]?))*/

/** `after` as markdown with its inserted and deleted words wrapped in the track marks. */
function trackedMarkdown(before: string, after: string): string {
  let out = ''
  const put = (text: string, mark: string): void => {
    const lines = text.split('\n')
    lines.forEach((line, i) => {
      if (i > 0) out += '\n'
      if (line === '') return
      const atStart = out === '' || out.endsWith('\n')
      const prefix = atStart ? (TRACK_LINE_PREFIX.exec(line)?.[0] ?? '') : ''
      const rest = line.slice(prefix.length)
      out += prefix + (rest === '' ? '' : mark + rest + TRACK_END)
    })
  }
  for (const seg of wordDiff(before.replace(/\r\n/g, '\n'), after.replace(/\r\n/g, '\n'))) {
    if (seg.kind === 'equal') out += seg.text
    else put(seg.text, seg.kind === 'insert' ? TRACK_INS : TRACK_DEL)
  }
  return out
}

const xmlEscape = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const CRC_TABLE = ((): Uint32Array => {
  const table = new Uint32Array(256)
  for (let n = 0; n < 256; n += 1) {
    let c = n
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    table[n] = c >>> 0
  }
  return table
})()

function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff
  for (const byte of bytes) c = (CRC_TABLE[(c ^ byte) & 0xff] ?? 0) ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

/** A zip with every entry stored (no compression): enough for a .docx. */
function storedZip(entries: [string, string][]): Uint8Array {
  const encoder = new TextEncoder()
  const parts: Uint8Array[] = []
  const central: Uint8Array[] = []
  let offset = 0
  const u16 = (v: number): number[] => [v & 0xff, (v >>> 8) & 0xff]
  const u32 = (v: number): number[] => [
    v & 0xff,
    (v >>> 8) & 0xff,
    (v >>> 16) & 0xff,
    (v >>> 24) & 0xff
  ]
  for (const [name, text] of entries) {
    const nameBytes = encoder.encode(name)
    const data = encoder.encode(text)
    const crc = crc32(data)
    const header = [
      ...u32(0x04034b50),
      ...u16(20),
      ...u16(0x0800),
      ...u16(0),
      ...u16(0),
      ...u16(0x21),
      ...u32(crc),
      ...u32(data.length),
      ...u32(data.length),
      ...u16(nameBytes.length),
      ...u16(0)
    ]
    parts.push(Uint8Array.from(header), nameBytes, data)
    central.push(
      Uint8Array.from([
        ...u32(0x02014b50),
        ...u16(20),
        ...u16(20),
        ...u16(0x0800),
        ...u16(0),
        ...u16(0),
        ...u16(0x21),
        ...u32(crc),
        ...u32(data.length),
        ...u32(data.length),
        ...u16(nameBytes.length),
        ...u16(0),
        ...u16(0),
        ...u16(0),
        ...u16(0),
        ...u32(0),
        ...u32(offset)
      ]),
      nameBytes
    )
    offset += header.length + nameBytes.length + data.length
  }
  const centralSize = central.reduce((n, p) => n + p.length, 0)
  const end = Uint8Array.from([
    ...u32(0x06054b50),
    ...u16(0),
    ...u16(0),
    ...u16(entries.length),
    ...u16(entries.length),
    ...u32(centralSize),
    ...u32(offset),
    ...u16(0)
  ])
  const all = [...parts, ...central, end]
  const out = new Uint8Array(all.reduce((n, p) => n + p.length, 0))
  let at = 0
  for (const p of all) {
    out.set(p, at)
    at += p.length
  }
  return out
}

const DOCX_STYLES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:pPr><w:spacing w:after="160" w:line="276" w:lineRule="auto"/></w:pPr><w:rPr><w:sz w:val="24"/></w:rPr></w:style>${[
  1, 2, 3, 4, 5, 6
]
  .map(
    (n) =>
      `<w:style w:type="paragraph" w:styleId="Heading${n}"><w:name w:val="heading ${n}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="80"/><w:outlineLvl w:val="${n - 1}"/></w:pPr><w:rPr><w:b/><w:sz w:val="${Math.max(24, 40 - n * 4)}"/></w:rPr></w:style>`
  )
  .join('')}</w:styles>`

const SCENE_BREAK_MARK = '⁣scene-break⁣'
const MONO = '<w:rPr><w:rFonts w:ascii="Courier New" w:hAnsi="Courier New"/></w:rPr>'

/**
 * The bytes of a minimal Word document (.docx) for markdown: headings, paragraphs, bold, italic,
 * code, quotes, and bullets, with no pictures or tables. Citations such as `[@key]` stay as text.
 * `api.compile.toDocx` calls it. Pure. Added in 0.71.0.
 *
 * @example
 * ```ts
 * const bytes = markdownToDocx('# One\n\nIt was *dark*.\n', { title: 'My Book' })
 * console.log(bytes.byteLength > 0) // true
 * ```
 */
export function markdownToDocx(markdown: string, options: CompileDocxOptions = {}): Uint8Array {
  const separator = typeof options.separator === 'string' ? options.separator : ''
  const sep = separator.trim()
  const tracked = options.tracked
  const trackAuthor =
    tracked !== undefined && typeof tracked.author === 'string' && tracked.author.trim() !== ''
      ? tracked.author.trim()
      : 'Veneer'
  const trackDate = (
    tracked !== undefined && typeof tracked.date === 'string' && tracked.date !== ''
      ? tracked.date
      : new Date().toISOString()
  ).replace(/\.\d+Z$/, 'Z')
  let trackId = 0
  const trackAttrs = (): string =>
    `w:id="${++trackId}" w:author="${xmlEscape(trackAuthor)}" w:date="${xmlEscape(trackDate)}"`
  if (tracked !== undefined) {
    markdown = trackedMarkdown(
      stripFrontmatterBlock(typeof tracked.base === 'string' ? tracked.base : ''),
      stripFrontmatterBlock(markdown)
    )
  }
  const stripTrack = (text: string): string => text.replace(TRACK_MARKS, '')
  const marked =
    sep === ''
      ? markdown
      : markdown
          .split('\n')
          .map((l) => (l.trim() === sep ? SCENE_BREAK_MARK : l))
          .join('\n')
  const runText = (props: string, text: string, mode: number): string => {
    if (mode === 2) {
      return `<w:del ${trackAttrs()}><w:r>${props}<w:delText xml:space="preserve">${xmlEscape(text)}</w:delText></w:r></w:del>`
    }
    const run = `<w:r>${props}<w:t xml:space="preserve">${xmlEscape(text)}</w:t></w:r>`
    return mode === 1 ? `<w:ins ${trackAttrs()}>${run}</w:ins>` : run
  }
  const runs = (text: string): string => {
    let mode = 0
    return docxInline(text)
      .map((run) => {
        const props =
          run.kind === 'bold'
            ? '<w:rPr><w:b/></w:rPr>'
            : run.kind === 'italic'
              ? '<w:rPr><w:i/></w:rPr>'
              : run.kind === 'code'
                ? MONO
                : ''
        let out = ''
        let buf = ''
        const flush = (): void => {
          if (buf !== '') out += runText(props, buf, mode)
          buf = ''
        }
        for (const ch of run.text) {
          if (ch === TRACK_INS || ch === TRACK_DEL || ch === TRACK_END) {
            flush()
            mode = ch === TRACK_INS ? 1 : ch === TRACK_DEL ? 2 : 0
          } else buf += ch
        }
        flush()
        return out
      })
      .join('')
  }
  /** The paragraph mark of a paragraph that is all inserted or all deleted is tracked too. */
  const paraMark = (text: string): string => {
    if (tracked === undefined) return ''
    const rest = text.replace(TRACK_DELETED, '').replace(TRACK_INSERTED, '')
    if (stripTrack(rest).trim() !== '') return ''
    if (text.includes(TRACK_DEL)) return `<w:rPr><w:del ${trackAttrs()}/></w:rPr>`
    if (text.includes(TRACK_INS)) return `<w:rPr><w:ins ${trackAttrs()}/></w:rPr>`
    return ''
  }
  const pPr = (inner: string, text: string): string => {
    const all = inner + paraMark(text)
    return all === '' ? '' : `<w:pPr>${all}</w:pPr>`
  }
  const paragraphs = docxBlocks(marked).map((b) => {
    if (b.kind === 'p' && stripTrack(b.text) === SCENE_BREAK_MARK) {
      return `<w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:t xml:space="preserve">${xmlEscape(sep)}</w:t></w:r></w:p>`
    }
    if (b.kind === 'h') {
      return `<w:p>${pPr(`<w:pStyle w:val="Heading${b.level}"/>`, b.text)}${runs(b.text)}</w:p>`
    }
    if (b.kind === 'li') {
      return `<w:p>${pPr('<w:ind w:left="720" w:hanging="360"/>', b.text)}<w:r><w:t xml:space="preserve">• </w:t></w:r>${runs(b.text)}</w:p>`
    }
    if (b.kind === 'quote') {
      return `<w:p>${pPr('<w:ind w:left="720"/>', b.text)}${runs(b.text)}</w:p>`
    }
    if (b.kind === 'code') {
      return `<w:p><w:r>${MONO}<w:t xml:space="preserve">${xmlEscape(stripTrack(b.text))}</w:t></w:r></w:p>`
    }
    return `<w:p>${pPr('', b.text)}${runs(b.text)}</w:p>`
  })
  const ns = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'
  const title = typeof options.title === 'string' ? options.title.trim() : ''
  const core =
    title === ''
      ? []
      : ([
          [
            'docProps/core.xml',
            `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${xmlEscape(title)}</dc:title></cp:coreProperties>`
          ]
        ] as [string, string][])
  const types = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>${title === '' ? '' : '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>'}</Types>`
  const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>${title === '' ? '' : '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>'}</Relationships>`
  return storedZip([
    ['[Content_Types].xml', types],
    ['_rels/.rels', rels],
    [
      'word/_rels/document.xml.rels',
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'
    ],
    ['word/styles.xml', DOCX_STYLES],
    [
      'word/document.xml',
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${ns}><w:body>${paragraphs.join('')}</w:body></w:document>`
    ],
    ...core
  ])
}

/**
 * One piece of a `wordDiff` result. `equal` text is in both versions, `delete` text only in the
 * first, `insert` text only in the second.
 */
export interface WordDiffSegment {
  kind: 'equal' | 'insert' | 'delete'
  text: string
}

/** A diff that would need more edits than this between two anchors gives up on that stretch. */
const DIFF_MAX_EDITS = 2000
/** A changed stretch longer than this many words and spaces is shown whole, not word by word. */
const DIFF_MAX_REGION_TOKENS = 60000
/** Recursion limit for anchoring on unique lines or words; past it, the plain diff takes over. */
const DIFF_MAX_DEPTH = 48

const RUN_EQUAL = 0
const RUN_DELETE = 1
const RUN_INSERT = 2

/** Runs are flat pairs (kind, count); a run the same kind as the last one extends it. */
function pushRun(out: number[], kind: number, count: number): void {
  if (count === 0) return
  if (out.length > 0 && out[out.length - 2] === kind) out[out.length - 1] += count
  else out.push(kind, count)
}

/**
 * Myers' O(ND) diff, giving up past `maxEdits`. Each step keeps only the diagonals it reached,
 * so memory is O(D²), not O(D·(N+M)).
 */
function myersRuns(a: Int32Array, b: Int32Array, maxEdits: number, out: number[]): boolean {
  const n = a.length
  const m = b.length
  const limit = Math.min(maxEdits, n + m)
  const off = limit + 1
  const v = new Int32Array(2 * limit + 3)
  const trace: Int32Array[] = []
  for (let d = 0; d <= limit; d++) {
    // Diagonals -d-1 .. d+1 as they stood before this step, at index k + d + 1.
    trace.push(v.slice(off - d - 1, off + d + 2))
    for (let k = -d; k <= d; k += 2) {
      let x =
        k === -d || (k !== d && v[off + k - 1] < v[off + k + 1])
          ? v[off + k + 1]
          : v[off + k - 1] + 1
      let y = x - k
      while (x < n && y < m && a[x] === b[y]) {
        x++
        y++
      }
      v[off + k] = x
      if (x >= n && y >= m) {
        const ops: number[] = []
        let cx = n
        let cy = m
        for (let s = d; s > 0; s--) {
          const t = trace[s]
          const ck = cx - cy
          const at = (kk: number): number => t[kk + s + 1]
          const prevK = ck === -s || (ck !== s && at(ck - 1) < at(ck + 1)) ? ck + 1 : ck - 1
          const prevX = at(prevK)
          const prevY = prevX - prevK
          while (cx > prevX && cy > prevY) {
            ops.push(RUN_EQUAL)
            cx--
            cy--
          }
          ops.push(cx === prevX ? RUN_INSERT : RUN_DELETE)
          cx = prevX
          cy = prevY
        }
        for (let i = 0; i < cx; i++) ops.push(RUN_EQUAL)
        for (let i = ops.length - 1; i >= 0; i--) pushRun(out, ops[i], 1)
        return true
      }
    }
  }
  return false
}

/**
 * Pairs of positions whose item occurs exactly once in each side, longest in-order subset
 * (patience diff's anchors). Prose rarely repeats a whole line, so this splits a long document
 * into small gaps cheaply.
 */
function uniqueAnchors(a: Int32Array, b: Int32Array): [number, number][] {
  const count = new Map<number, number>()
  for (let i = 0; i < a.length; i++) count.set(a[i], (count.get(a[i]) ?? 0) + 1)
  const inB = new Map<number, number>()
  for (let j = 0; j < b.length; j++) {
    const c = count.get(b[j])
    if (c !== 1) continue
    inB.set(b[j], inB.has(b[j]) ? -1 : j)
  }
  const pairs: [number, number][] = []
  for (let i = 0; i < a.length; i++) {
    const j = inB.get(a[i])
    if (j !== undefined && j >= 0) pairs.push([i, j])
  }
  if (pairs.length === 0) return pairs
  // Longest increasing run of b positions (patience sorting), so anchors never cross.
  const tails: number[] = []
  const prev = new Int32Array(pairs.length).fill(-1)
  for (let p = 0; p < pairs.length; p++) {
    let lo = 0
    let hi = tails.length
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (pairs[tails[mid]][1] < pairs[p][1]) lo = mid + 1
      else hi = mid
    }
    if (lo > 0) prev[p] = tails[lo - 1]
    tails[lo] = p
  }
  const out: [number, number][] = []
  for (let p = tails[tails.length - 1]; p !== -1; p = prev[p]) out.push(pairs[p])
  return out.reverse()
}

function diffRuns(a: Int32Array, b: Int32Array, out: number[], depth: number): void {
  const min = Math.min(a.length, b.length)
  let start = 0
  while (start < min && a[start] === b[start]) start++
  let endA = a.length
  let endB = b.length
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA--
    endB--
  }
  pushRun(out, RUN_EQUAL, start)
  const ma = a.subarray(start, endA)
  const mb = b.subarray(start, endB)
  if (ma.length === 0 || mb.length === 0) {
    pushRun(out, RUN_DELETE, ma.length)
    pushRun(out, RUN_INSERT, mb.length)
  } else {
    const anchors = depth < DIFF_MAX_DEPTH ? uniqueAnchors(ma, mb) : []
    if (anchors.length > 0) {
      let pa = 0
      let pb = 0
      for (const [ia, ib] of anchors) {
        diffRuns(ma.subarray(pa, ia), mb.subarray(pb, ib), out, depth + 1)
        pushRun(out, RUN_EQUAL, 1)
        pa = ia + 1
        pb = ib + 1
      }
      diffRuns(ma.subarray(pa), mb.subarray(pb), out, depth + 1)
    } else if (!myersRuns(ma, mb, DIFF_MAX_EDITS, out)) {
      pushRun(out, RUN_DELETE, ma.length)
      pushRun(out, RUN_INSERT, mb.length)
    }
  }
  pushRun(out, RUN_EQUAL, a.length - endA)
}

/** Diffs two lists of strings; `ids` gives equal strings one number across both. */
function diffPieces(
  a: string[],
  b: string[],
  emit: (kind: WordDiffSegment['kind'], text: string) => void
): void {
  const ids = new Map<string, number>()
  const intern = (list: string[]): Int32Array => {
    const out = new Int32Array(list.length)
    for (let i = 0; i < list.length; i++) {
      let id = ids.get(list[i])
      if (id === undefined) ids.set(list[i], (id = ids.size))
      out[i] = id
    }
    return out
  }
  const runs: number[] = []
  diffRuns(intern(a), intern(b), runs, 0)
  let ia = 0
  let ib = 0
  for (let r = 0; r < runs.length; r += 2) {
    const count = runs[r + 1]
    if (runs[r] === RUN_EQUAL) {
      emit('equal', a.slice(ia, ia + count).join(''))
      ia += count
      ib += count
    } else if (runs[r] === RUN_DELETE) {
      emit('delete', a.slice(ia, ia + count).join(''))
      ia += count
    } else {
      emit('insert', b.slice(ib, ib + count).join(''))
      ib += count
    }
  }
}

const splitLines = (text: string): string[] => text.match(/[^\n]*\n|[^\n]+$/g) ?? []
const splitWords = (text: string): string[] => text.match(/\s+|\S+/g) ?? []

/**
 * A word-by-word diff of two texts, for compare views (a history plugin showing what changed
 * between versions). Returns segments in order: joining every `equal` and `delete` gives
 * `before` back exactly, and every `equal` and `insert` gives `after`.
 *
 * A word is a run of non-space characters, punctuation included, so `text.` becoming
 * `text, indeed.` is one deletion and one insertion. Spaces between two changes on a line join
 * them into one change, and inside a change the deletion always comes before the insertion.
 * Lines are compared first and words only inside changed lines, so 100,000-word documents
 * finish well within a second; a changed stretch too long or too different to compare word by
 * word comes back as one deletion and one insertion. A pure function; it never throws.
 *
 * This ports the word level of GitWrite's `get_word_level_diff`, with one difference: GitWrite
 * shows a changed line pair under 60% similar as whole lines, while `wordDiff` still shows the
 * words the two share (`final word` → `final change` keeps `final ` as equal).
 *
 * @example
 * ```ts
 * const segments = wordDiff('The old line of text.', 'The new line of text, indeed.')
 * const added = segments.filter((s) => s.kind === 'insert').map((s) => s.text)
 * console.log(added) // ['new', 'text, indeed.']
 * ```
 */
export function wordDiff(before: string, after: string): WordDiffSegment[] {
  const raw: WordDiffSegment[] = []
  const emit = (kind: WordDiffSegment['kind'], text: string): void => {
    if (text !== '') raw.push({ kind, text })
  }
  let oldRegion: string[] = []
  let newRegion: string[] = []
  const flush = (): void => {
    if (oldRegion.length === 0 && newRegion.length === 0) return
    const oldText = oldRegion.join('')
    const newText = newRegion.join('')
    const oldWords = splitWords(oldText)
    const newWords = splitWords(newText)
    if (oldWords.length + newWords.length > DIFF_MAX_REGION_TOKENS) {
      emit('delete', oldText)
      emit('insert', newText)
    } else {
      diffPieces(oldWords, newWords, emit)
    }
    oldRegion = []
    newRegion = []
  }
  diffPieces(splitLines(before), splitLines(after), (kind, text) => {
    if (kind === 'equal') {
      flush()
      emit('equal', text)
    } else if (kind === 'delete') oldRegion.push(text)
    else newRegion.push(text)
  })
  flush()
  return tidyWordDiff(raw)
}

/**
 * Spaces (not line breaks) between two changes join them; each run of changes becomes one
 * deletion then one insertion; neighbours of one kind merge.
 */
function tidyWordDiff(raw: WordDiffSegment[]): WordDiffSegment[] {
  const out: WordDiffSegment[] = []
  let del = ''
  let ins = ''
  const flushChange = (): void => {
    if (del !== '') out.push({ kind: 'delete', text: del })
    if (ins !== '') out.push({ kind: 'insert', text: ins })
    del = ''
    ins = ''
  }
  for (let i = 0; i < raw.length; i++) {
    const s = raw[i]
    if (s.kind === 'delete') del += s.text
    else if (s.kind === 'insert') ins += s.text
    else if (
      (del !== '' || ins !== '') &&
      i + 1 < raw.length &&
      raw[i + 1].kind !== 'equal' &&
      /^[^\S\n]+$/.test(s.text)
    ) {
      del += s.text
      ins += s.text
    } else {
      flushChange()
      const last = out[out.length - 1]
      if (last !== undefined && last.kind === 'equal') last.text += s.text
      else out.push({ kind: 'equal', text: s.text })
    }
  }
  flushChange()
  return out
}

const DATE_TOKEN = /\[([^\]]*)\]|YYYY|YY|MMMM|MMM|MM|M|DD|D|dddd|ddd|HH|mm/g
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
]
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/**
 * Writes `date` in a moment-style `format` (what Obsidian's daily notes use), in English. The
 * tokens are `YYYY`, `YY`, `MMMM` (November), `MMM` (Nov), `MM`, `M`, `DD`, `D`, `dddd`
 * (Monday), `ddd` (Mon), `HH`, and `mm`; text in `[square brackets]` is written as it is, and
 * every other character is literal. A pure function; it never throws. Added in 0.55.0.
 *
 * @example
 * ```ts
 * const day = formatDatePattern('dddd, MMMM D, YYYY', new Date(2026, 10, 3))
 * console.log(day) // 'Tuesday, November 3, 2026'
 * ```
 */
export function formatDatePattern(format: string, date: Date): string {
  const pad = (n: number, width = 2): string => String(n).padStart(width, '0')
  return format.replace(DATE_TOKEN, (token, literal: string | undefined) => {
    if (literal !== undefined) return literal
    switch (token) {
      case 'YYYY':
        return pad(date.getFullYear(), 4)
      case 'YY':
        return pad(date.getFullYear() % 100)
      case 'MMMM':
        return MONTH_NAMES[date.getMonth()]
      case 'MMM':
        return MONTH_NAMES[date.getMonth()].slice(0, 3)
      case 'MM':
        return pad(date.getMonth() + 1)
      case 'M':
        return String(date.getMonth() + 1)
      case 'DD':
        return pad(date.getDate())
      case 'D':
        return String(date.getDate())
      case 'dddd':
        return DAY_NAMES[date.getDay()]
      case 'ddd':
        return DAY_NAMES[date.getDay()].slice(0, 3)
      case 'HH':
        return pad(date.getHours())
      default:
        return pad(date.getMinutes())
    }
  })
}

/** The first letters in `format` that are not a date token, or null when every one is. */
function unsupportedDateToken(format: string): string | null {
  const rest = format.replace(DATE_TOKEN, '\u0000')
  const found = /([A-Za-z])\1*/.exec(rest)
  return found === null ? null : found[0]
}

/**
 * Why `pattern` (a path pattern holding `{{date:FORMAT}}` parts) can't be used, in a sentence
 * naming the token, or null when it can: a letter that is not a `formatDatePattern` token, or
 * `{{title}}`, which names no date. Added in 0.55.0.
 *
 * @example
 * ```ts
 * const problem = datePatternProblem('{{date:YYYY-MM-DD HH:ss}}.md')
 * console.log(problem) // 'The date token "ss" is not supported.'
 * ```
 */
export function datePatternProblem(pattern: string): string | null {
  if (pattern.includes('{{title}}')) return 'A date pattern cannot use {{title}}.'
  for (const part of pattern.matchAll(/\{\{date:([^}]*)\}\}/g)) {
    const bad = unsupportedDateToken(part[1])
    if (bad !== null) return `The date token "${bad}" is not supported.`
  }
  return null
}

const escapeRegExp = (text: string): string => text.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')

/**
 * Reads the date a path stands for: the inverse of writing `pattern` (parts like
 * `{{date:YYYY}}/{{date:YYYY-MM-DD}}.md`) with `formatDatePattern`. Resolves an ISO date
 * (`2026-11-03`) when the whole path fits the pattern, names a real day (not February 30), and
 * every part that names the same thing agrees (the year in the folder and in the file name), or
 * null. Needs a year, a month, and a day among the tokens. A pure function; it never throws.
 * Added in 0.55.0.
 *
 * @example
 * ```ts
 * const date = parseDatePattern('{{date:YYYY}}/{{date:YYYY-MM-DD}}.md', '2026/2026-11-03.md')
 * console.log(date) // '2026-11-03'
 * ```
 */
export function parseDatePattern(pattern: string, path: string): string | null {
  if (datePatternProblem(pattern) !== null) return null
  const kinds: string[] = []
  const source = pattern
    .split(/(\{\{date:[^}]*\}\})/)
    .map((part) => {
      const date = /^\{\{date:([^}]*)\}\}$/.exec(part)
      if (date === null) return escapeRegExp(part)
      let out = ''
      let last = 0
      for (const m of date[1].matchAll(DATE_TOKEN)) {
        out += escapeRegExp(date[1].slice(last, m.index))
        last = m.index + m[0].length
        if (m[1] !== undefined) {
          out += escapeRegExp(m[1])
          continue
        }
        kinds.push(m[0])
        switch (m[0]) {
          case 'YYYY':
            out += '(\\d{4})'
            break
          case 'YY':
          case 'MM':
          case 'DD':
          case 'HH':
          case 'mm':
            out += '(\\d{2})'
            break
          case 'M':
          case 'D':
            out += '(\\d{1,2})'
            break
          case 'MMMM':
            out += `(${MONTH_NAMES.join('|')})`
            break
          case 'MMM':
            out += `(${MONTH_NAMES.map((n) => n.slice(0, 3)).join('|')})`
            break
          case 'dddd':
            out += `(${DAY_NAMES.join('|')})`
            break
          default:
            out += `(${DAY_NAMES.map((n) => n.slice(0, 3)).join('|')})`
        }
      }
      return out + escapeRegExp(date[1].slice(last))
    })
    .join('')
  const match = new RegExp(`^${source}$`, 'i').exec(path)
  if (match === null) return null
  let year: number | null = null
  let month: number | null = null
  let day: number | null = null
  let weekday: string | null = null
  let agree = true
  const set = (current: number | null, next: number): number | null => {
    if (current !== null && current !== next) agree = false
    return next
  }
  kinds.forEach((kind, i) => {
    const text = match[i + 1]
    switch (kind) {
      case 'YYYY':
        year = set(year, Number(text))
        break
      case 'YY':
        year = set(year, 2000 + Number(text))
        break
      case 'MM':
      case 'M':
        month = set(month, Number(text))
        break
      case 'MMMM':
        month = set(month, MONTH_NAMES.findIndex((n) => n.toLowerCase() === text.toLowerCase()) + 1)
        break
      case 'MMM':
        month = set(
          month,
          MONTH_NAMES.findIndex((n) => n.slice(0, 3).toLowerCase() === text.toLowerCase()) + 1
        )
        break
      case 'DD':
      case 'D':
        day = set(day, Number(text))
        break
      case 'dddd':
      case 'ddd':
        weekday = text.slice(0, 3).toLowerCase()
        break
      default:
        break
    }
  })
  if (!agree || year === null || month === null || day === null) return null
  const check = new Date(year, month - 1, day)
  if (check.getFullYear() !== year || check.getMonth() !== month - 1 || check.getDate() !== day) {
    return null
  }
  if (weekday !== null && DAY_NAMES[check.getDay()].slice(0, 3).toLowerCase() !== weekday) {
    return null
  }
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

/**
 * Obsidian's daily-notes settings in the open project (`.obsidian/daily-notes.json`), as
 * `api.workspace.obsidianDailyNotes` reads them (Story 28.4). Obsidian's own defaults fill what
 * the file leaves out.
 */
export interface ObsidianDailyNotes {
  /** The folder daily notes live in, project-relative, no slashes at the ends; '' for the root. */
  folder: string
  /** A moment-style date format, `YYYY-MM-DD` by default; may hold `/` for sub-folders. */
  format: string
  /** A project-relative path to the template note, or '' for none. */
  template: string
}

/** Options for `api.workspace.createFromTemplate`. */
export interface CreateFromTemplateOptions {
  /** Fills `{{title}}`; without it the writer is asked when the template needs one. */
  title?: string
  /**
   * An ISO date (`2026-11-03`) for the pattern's and body's `{{date:FORMAT}}` parts; today when
   * left out. Added in 0.55.0.
   */
  date?: string
  /**
   * When no file is at the path, opens a page holding the rendered text and writes nothing: the
   * file is made on the writer's first change (a typed key, a paste, a Properties edit, a result
   * applied from the selection box). Closing the page untouched leaves no file, no Files entry,
   * and no `vault:created` event. Added in 0.55.0.
   */
  lazy?: boolean
  /**
   * Replaces the template's name pattern for this one call, with the same `{{date:FORMAT}}`
   * parts and `/` for folders (a plugin that follows the writer's own layout). Must end in
   * `.md`; rejects `workspace/bad-pattern` otherwise. Added in 0.55.0.
   */
  pattern?: string
  /**
   * Replaces the template's body for this one call (up to 100 KB). `{{date:FORMAT}}` and
   * `{{title}}` in it are still filled. Added in 0.55.0.
   */
  body?: string
  /**
   * Replaces the template's `folder` for this one call: a project-relative folder (`''` is the
   * project root), made if missing, so a command can put a new scene in the chapter the writer is
   * in. A path that leaves the project, or has a hidden part, rejects `workspace/bad-pattern`.
   * Added in 0.64.0.
   */
  folder?: string
}

/** Options for `api.workspace.pick`. */
export interface WorkspacePickOptions {
  title: string
  items: { id: string; title: string; detail?: string }[]
}

/**
 * The window's project and open document (FR-10, AD-14). Plugins never touch the filesystem
 * (AD-6): opening goes through main, which scope-checks every path.
 */
export interface WorkspaceApi {
  /**
   * What is open now: the project or loose file's folder and the open document's API path.
   *
   * @example
   * ```ts
   * const { project, document } = api.workspace.current()
   * if (project?.kind === 'project' && document !== null) {
   *   console.log(`Editing ${document} in ${project.name}`)
   * }
   * ```
   */
  current(): WorkspaceState
  /**
   * The open project's type with its inheritance applied, or null (no project, no type set, or
   * the plugin that offers it is off). A project has one type, stored in `.veneer/project.json`
   * (FR-37, AD-13).
   *
   * @example
   * ```ts
   * const type = api.workspace.projectType()
   * const needsPov = type?.frontmatter.some((f) => f.key === 'pov' && f.required)
   * ```
   */
  projectType(): ResolvedProjectType | null
  /**
   * Makes a document from one of the open project's type's templates, by template ID, and opens
   * it with the caret after the frontmatter. Resolves the project-relative path. When the
   * template's name uses `{{title}}` and no `title` is given, the writer is asked for one; a
   * cancel rejects with `workspace/cancelled`. When the file already exists it opens and nothing
   * is written. Rejects `workspace/no-template` for an unknown template, and `workspace/bad-date`
   * for a `date` that names no real day. Added in 0.49.0; `date` and `lazy` in 0.55.0.
   *
   * @example
   * ```ts
   * const path = await api.workspace.createFromTemplate('today')
   * ```
   */
  createFromTemplate(templateId: string, options?: CreateFromTemplateOptions): Promise<string>
  /**
   * Asks the writer to pick one of a short list with the kernel's pick card. Resolves the chosen
   * item's `id`, or `null` when cancelled. Added in 0.49.0.
   *
   * @example
   * ```ts
   * const id = await api.workspace.pick({ title: 'New…', items: [{ id: 'a', title: 'Day' }] })
   * ```
   */
  pick(options: WorkspacePickOptions): Promise<string | null>
  /**
   * Makes the document at `path` (an API path) the open one, the way a Finder open does: the
   * current document is saved first. Resolves once main has opened it. Rejects, carrying
   * `pluginId`, with `vault/out-of-scope` (outside the project or loose file, or not a markdown
   * document), `vault/read-failed` (missing, or a folder), or `plugin/unavailable`. For the two
   * vault codes the kernel has already shown "Couldn't open <path>: <reason>.", and a handler
   * that lets the rejection through is not failed for it.
   *
   * With `select` (Story 2.10), the range (offsets into the document's text, `\n` line endings,
   * no BOM: what `vault.search` reports) is selected once the document shows, with origin
   * `find`, and scrolled into view. When `path` is already the open document it is not
   * reloaded: only the selection moves, and undo history stays. A range past the end is
   * clamped; a malformed one is ignored.
   *
   * @example
   * ```ts
   * await api.workspace.open('chapters/one.md', { select: { from: 0, to: 5 } })
   * ```
   */
  open(path: string, options?: WorkspaceOpenOptions): Promise<void>
  /**
   * Opens a folder of the open project (an API path) as a project of its own, the same as File >
   * Open Folder…: with `newWindow` in a new window (a window that already has that project
   * comes forward instead), otherwise in this window. Rejects, carrying `pluginId`, with
   * `vault/out-of-scope` for a path outside the project and `vault/read-failed` when it is not
   * a folder. Added in 0.47.0.
   *
   * @example
   * ```ts
   * await api.workspace.openFolder('drafts', { newWindow: true })
   * ```
   */
  openFolder(path: string, options?: WorkspaceOpenFolderOptions): Promise<void>
  /**
   * Shows a file, image, or folder of the open project in the system file manager (Finder), by
   * API path; `''` is the project root. Rejects, carrying `pluginId`, with `vault/out-of-scope`
   * for a path outside the project and `vault/read-failed` when it does not exist. Added in
   * 0.47.0.
   *
   * @example
   * ```ts
   * await api.workspace.reveal('chapters/one.md')
   * ```
   */
  reveal(path: string): Promise<void>
  /**
   * Shows an image from the open project in the system file manager (Finder), by API path
   * (`images/cover.png`). Rejects `clipboard/bad-image` for anything that is not an image inside
   * the project.
   *
   * @example
   * ```ts
   * await api.workspace.revealImage('images/cover.png')
   * ```
   */
  revealImage(path: string): Promise<void>
  /**
   * Opens the loose file's folder as a project, the same flow as File > Open Folder…: the
   * document stays open with the same key, so its snapshots and session survive (AD-14).
   * Rejects, carrying `pluginId`, with `vault/out-of-scope` when the open document isn't a
   * loose file, `vault/unknown-document` with none open, or `plugin/unavailable`.
   *
   * @example
   * ```ts
   * api.commands.handle('my-plugin:promote', () => api.workspace.openFolderAsProject())
   * ```
   */
  openFolderAsProject(): Promise<void>
  /**
   * Asks the writer for a grid size with the kernel's grid picker (Story 11.8, AD-4): a small
   * popover of cells, "3 × 4" while the pointer moves across it, a click or Enter to choose, Esc
   * to cancel. Resolves the chosen `{ rows, cols }`, or `null` when the writer cancelled (or the
   * picker is not available). A second call while one is open cancels the first.
   *
   * @example
   * ```ts
   * const size = await api.workspace.pickGrid({ anchor: { x: 200, y: 120 } })
   * if (size !== null) console.log(`${size.rows} rows by ${size.cols} columns`)
   * ```
   */
  pickGrid(options?: GridPickOptions): Promise<GridChoice | null>
  /**
   * Asks the writer one question with the kernel's text field (Story 13.5, AD-4): a title, a
   * line to type in (starting with `value`, selected), Enter to answer, Esc or a click outside
   * to cancel. Resolves the text as typed (not trimmed), or `null` when the writer cancelled (or
   * no card is available). A second call while one is open cancels the first. A plugin never
   * draws its own input. Rejects with `plugin/failed` when `title` is empty.
   *
   * @example
   * ```ts
   * const name = await api.workspace.ask({ title: 'Rename image', value: 'cover.png' })
   * if (name !== null) await api.vault.rename('images/cover.png', `images/${name}`)
   * ```
   */
  ask(options: AskOptions): Promise<string | null>
  /**
   * Asks the writer for image files with the system file dialog (Story 11.13, AD-6): it starts
   * where Open Folder starts and allows several files. Resolves each chosen file's name and bytes
   * (a file over `MAX_IMAGE_BYTES` comes back one byte past it, so `vault.saveImage` refuses it
   * as too large), or an empty list when the writer cancelled. The plugin saves them with
   * `vault.saveImage`, which applies the paste rules.
   *
   * @example
   * ```ts
   * for (const image of await api.workspace.pickImages()) {
   *   const saved = await api.vault.saveImage(image.bytes, image.name)
   *   console.log(`![${saved.alt}](${saved.link})`)
   * }
   * ```
   */
  pickImages(): Promise<PickedImage[]>
  /**
   * Opens an address outside Veneer (Story 27.3): a web address (`http` or `https`) in the
   * browser, or an `obsidian://`, `joplin://`, or `zotero://` link in that app. The app links open
   * only for a plugin that has a matching source: `obsidian` after the writer granted it a folder
   * with `api.sources`, `joplin` and `zotero` after the writer allowed it a local address. Rejects
   * `workspace/refused` for anything else.
   * @example
   * ```ts
   * await api.workspace.openExternal('https://example.com/docs')
   * ```
   */
  openExternal(url: string): Promise<void>
  /**
   * The writer's macOS text replacements (System Settings > Keyboard > Text Replacements), as
   * `{ shortcut, phrase }` pairs (Story 17.8). Main reads them; a plugin never touches the
   * system. Resolves an empty list unless the writer turned on Text replacements in Settings,
   * and always off macOS, so a plugin sees the list only when the writer asked for it. The
   * pairs are the writer's own text: never log them.
   *
   * @example
   * ```ts
   * const pairs = await api.workspace.textReplacements()
   * console.log(`${pairs.length} text replacements`)
   * ```
   */
  textReplacements(): Promise<TextReplacement[]>
  /**
   * Offers values for one frontmatter field of a project type: the Properties form shows them as
   * the writer types in a `list` or `text` field, and still takes any value. `values` replaces
   * the last set for that type and key (a type's parents share it: a child type sees its
   * parent's). At most 500 values, each at most 80 characters, blanks and repeats dropped;
   * anything else rejects `workspace/bad-suggestions`. Per window, not saved. Disposing removes
   * this set. Added in 0.68.0.
   *
   * @example
   * ```ts
   * api.workspace.setFieldSuggestions('jekyll/blog', 'tags', ['writing', 'craft'])
   * ```
   */
  setFieldSuggestions(typeId: string, key: string, values: string[]): Disposable
  /**
   * Calls `handler` after any plugin set or removed field suggestions, so a form that shows them
   * can redraw. Lasts until you dispose it or the plugin unloads. Added in 0.68.0.
   *
   * @example
   * ```ts
   * api.workspace.onFieldSuggestionsChanged(() => console.log('suggestions changed'))
   * ```
   */
  onFieldSuggestionsChanged(handler: () => void): Disposable
  /**
   * Sets this plugin's look for the page, or clears it with `null` (Story 28.3). `font` must be
   * a family the plugin declares in `contributes.fonts` and applies to the body text only,
   * winning over the writer's page font while set. `tint` is blended over the page at 12%,
   * moving there over `transitionMs` (no motion under Reduce Motion). One look per plugin; the
   * last plugin to set one wins; it clears when the plugin is disabled or unloaded. Rejects
   * `workspace/bad-look` for an undeclared font or a bad color.
   *
   * @example
   * ```ts
   * api.workspace.setPageLook({ font: 'Special Elite', tint: '#c9b79c', transitionMs: 2000 })
   * ```
   */
  setPageLook(look: PageLook | null): void
  /**
   * Obsidian's daily-notes settings for the open project: the one file
   * `.obsidian/daily-notes.json`, read-only and nothing else under `.obsidian`. Resolves `null`
   * when the project has none (or it is unreadable), so a diary can follow the layout a vault
   * already uses (Story 28.4). Added in 0.55.0.
   *
   * @example
   * ```ts
   * const notes = await api.workspace.obsidianDailyNotes()
   * const pattern = notes === null ? 'Diary/{{date:YYYY-MM-DD}}.md' : `${notes.folder}/{{date:${notes.format}}}.md`
   * ```
   */
  obsidianDailyNotes(): Promise<ObsidianDailyNotes | null>
}

/** One macOS text replacement: typing `shortcut` and a space becomes `phrase`. */
export interface TextReplacement {
  shortcut: string
  phrase: string
}

/** One file chosen in `api.workspace.pickImages`. */
export interface PickedImage {
  /** The file's own name, without its folder. */
  name: string
  bytes: Uint8Array
}

/** Where and how `api.workspace.pickGrid` opens (Story 11.8). */
export interface GridPickOptions {
  /**
   * Window coordinates, in CSS pixels (such as an editor's caret position), the picker opens
   * beside. Without it the picker opens near the top centre of the page.
   */
  anchor?: { x: number; y: number }
  /** Cells the grid starts with, 1 to 10 each; the default is 6 by 6. It grows toward 10 by 10. */
  rows?: number
  cols?: number
}

/** What `api.workspace.ask` shows (Story 13.5). Each text is capped at 500 characters. */
export interface AskOptions {
  /** The question, above the field. */
  title: string
  /** What the field starts with; selected so typing replaces it. */
  value?: string
  placeholder?: string
}

/** The size the writer chose in `api.workspace.pickGrid`. */
export interface GridChoice {
  rows: number
  cols: number
}

/**
 * Where a command sits for one kind of project: in that project's menu, and maybe among the few
 * buttons on its panel (`CommandContribution.projectMenu`). Added in 0.111.0.
 */
export interface ProjectMenuPlace {
  /**
   * The project types whose menu lists the command: an ID such as `jekyll/blog`, or a list of 1 to
   * 8. A type that `extends` one of these counts. Any plugin's types; one no plugin offers is
   * ignored.
   *
   * @example
   * const projectType: string[] = ['jekyll/blog', 'ghost/blog']
   */
  projectType: string | string[]
  /**
   * A lowercase-hyphen name (at most 40 characters) for the run of entries it sits with. It is
   * not shown: a line divides one group from the next. Use a group another plugin uses to join it.
   *
   * @example
   * const group: string = 'links'
   */
  group: string
  /**
   * Where it sits: a whole number from 0 to 9999, lower first; 9000 when left out. A group stands
   * where its lowest entry does. Panel buttons keep this order.
   *
   * @example
   * const order: number = 310
   */
  order?: number
  /**
   * True to ask for a button on the project's panel. A panel shows four at most: when the menu
   * holds more than the buttons, the first three by order and a More button.
   *
   * @example
   * const panel: boolean = true
   */
  panel?: boolean
  /**
   * The button's words on the panel, when the command's title is too long for a narrow one: 1 to
   * 20 characters. The menu always shows the title.
   *
   * @example
   * const label: string = 'Link Check'
   */
  label?: string
}

/**
 * Says a panel is the main one for a kind of project (`SurfaceContribution.mainPanel`). The kernel
 * draws that project's panel buttons at the top of it. Added in 0.111.0.
 */
export interface MainPanel {
  /**
   * The project types this is the main panel for: an ID such as `jekyll/blog`, or a list of 1 to
   * 8. A type that `extends` one of these counts.
   *
   * @example
   * const projectType: string = 'jekyll/blog'
   */
  projectType: string | string[]
  /**
   * Command IDs the panel's own view already draws as buttons. The kernel leaves them off its
   * buttons and its More list, so nothing shows twice; the project menu still lists them.
   *
   * @example
   * const ownButtons: string[] = ['jekyll:new-post']
   */
  ownButtons?: string[]
}

/**
 * What a Settings button's command sets (see `CommandContribution.shows`). Added in 0.111.0.
 *
 * @example
 * const shows: SettingsShows = { projectData: 'images.style', field: 'text' }
 */
export type SettingsShows =
  | { secret: string }
  | { signIn: string }
  | { folders: true }
  | { projectData: string; field?: string }

/** A command contribution. `id` is the full contribution ID, `<pluginId>:<name>`. */
export interface CommandContribution {
  id: string
  title: string
  /**
   * Extra words the command palette matches as if they were in the title (Story 18.4): at most
   * `MAX_KEYWORDS` (10), each 1 to `MAX_KEYWORD_LENGTH` (40) characters. Added in 0.47.0.
   */
  keywords?: string[]
  /**
   * List this command (in the palette and the menus) only while the open document's extension is
   * one of these: 1 to 4 lowercase extensions, never `md` or `markdown`. With no document open
   * nothing matches. A keybinding to the command still runs it. Added in 0.75.0.
   *
   * @example
   * // manifest.json: { "id": "script:export-pdf", "title": "Export PDF", "extensions": ["fountain"] }
   * const command: CommandContribution = { id: 'script:export-pdf', title: 'Export PDF', extensions: ['fountain'] }
   */
  extensions?: string[]
  /** True when this feature needs an AI model; hidden while AI features are off. */
  usesAI?: boolean
  /**
   * `"export"` lists this command in the File > Export submenu as well as the palette, so a
   * writer looking for ways to get a document out finds every plugin's export in one place. The
   * command shows there only while its plugin is on. Added in 0.90.0.
   *
   * @example
   * // manifest.json: { "id": "script:export-pdf", "title": "Export PDF", "menu": "export" }
   * const command: CommandContribution = { id: 'script:export-pdf', title: 'Export PDF', menu: 'export' }
   *
   * `"settings"` (0.108.0) draws the command as a button at the top of its plugin's group on every
   * Settings page where that group shows, beside Help. The palette still lists it.
   *
   * @example
   * const command: CommandContribution = { id: 'research:manage-sources', title: 'Research sources', menu: 'settings' }
   */
  menu?: 'export' | 'settings'
  /**
   * What a `"settings"` command sets, so its Settings page shows the current state above the
   * button. The app reads it; no secret value is ever shown. `secret`: a key in `api.secrets`
   * ("Stored" or "Not set", with Remove). `signIn`: a `contributes.oauth` name ("Signed in" or
   * not). `folders`: the folders granted through `api.sources`, each with Remove. `projectData`: an
   * `api.projectData` key, showing the open project's value, or its `field`. Commands with the same
   * `shows` share one row. Added in 0.111.0.
   *
   * @example
   * const command: CommandContribution = { id: 'freelance:set-payment', title: 'Set invoice payment details', menu: 'settings', shows: { secret: 'payment-details' } }
   */
  shows?: SettingsShows
  /**
   * List this command (in the palette and the menus) only while the open project's type, or a type
   * it extends, is one of these: a project type ID such as `jekyll/blog`, or a list of 1 to 8.
   * Without it the command shows wherever its plugin is on. A keybinding still runs it. Added in
   * 0.93.0.
   *
   * @example
   * // manifest.json: { "id": "notes:ideas", "title": "Article Ideas", "projectType": ["jekyll/blog", "ghost/blog"] }
   * const command: CommandContribution = { id: 'notes:ideas', title: 'Article Ideas', projectType: ['jekyll/blog', 'ghost/blog'] }
   */
  projectType?: string | string[]
  /**
   * Lists this command in the menu of a kind of project, and maybe on its panel: one place, or up
   * to 8 when different kinds want it in different groups (the place for the project's own type
   * wins over one for a type it extends). Unlike `projectType`, it hides nothing: the command stays
   * in the palette wherever it was. A command of a plugin that is off, one hidden in the project,
   * or one that uses AI while AI features are off gets no place. Added in 0.111.0.
   *
   * @example
   * // manifest.json: { "id": "notes:check", "title": "Check My Notes", "projectMenu": { "projectType": ["jekyll/blog", "ghost/blog"], "group": "links", "order": 330, "panel": true } }
   * const command: CommandContribution = { id: 'notes:check', title: 'Check My Notes', projectMenu: { projectType: ['jekyll/blog', 'ghost/blog'], group: 'links', order: 330, panel: true } }
   */
  projectMenu?: ProjectMenuPlace | ProjectMenuPlace[]
  /**
   * `false` keeps this command from the chat: the chat's command list never shows it and cannot
   * run it. Without it the chat may run the command (a command that changes anything shows the
   * writer a card first). Added in 0.100.0.
   *
   * @example
   * // manifest.json: { "id": "notes:wipe", "title": "Wipe Notes", "agent": false }
   * const command: CommandContribution = { id: 'notes:wipe', title: 'Wipe Notes', agent: false }
   */
  agent?: false
  /**
   * What running the command does, so the chat knows whether to ask first: `show` only opens or
   * shows something (the chat runs it at once); `write` writes files; `settings` changes a
   * setting; `online` sends text to a service over the network; `spend` costs money. One name or
   * a list. A command with no `effect` is treated as `write` (the chat asks first) until you mark
   * it. Added in 0.100.0.
   *
   * @example
   * // manifest.json: { "id": "notes:open-panel", "title": "Open Notes Panel", "effect": "show" }
   * const command: CommandContribution = { id: 'notes:open-panel', title: 'Open Notes Panel', effect: 'show' }
   */
  effect?: CommandEffect | CommandEffect[]
  /**
   * The input the command takes, as up to 8 named values the chat can fill in. A command that
   * needs input and has no `args` is open to the chat only if it asks the writer itself. Added
   * in 0.100.0.
   *
   * @example
   * // manifest.json: { "id": "notes:open-day", "title": "Open Day", "args": { "date": { "type": "string", "description": "YYYY-MM-DD", "required": true } } }
   * const command: CommandContribution = { id: 'notes:open-day', title: 'Open Day', args: { date: { type: 'string', description: 'YYYY-MM-DD', required: true } } }
   */
  args?: Record<string, CommandArg>
}

/** What running a command does (`CommandContribution.effect`, 0.100.0). */
export type CommandEffect = 'show' | 'write' | 'settings' | 'online' | 'spend'

/** One named input of a command (`CommandContribution.args`, 0.100.0). */
export interface CommandArg {
  type: 'string' | 'number' | 'boolean'
  /** One line for the chat, up to 200 characters. */
  description?: string
  /** True when the command cannot run without it. */
  required?: boolean
  /** The only values allowed (1 to 20 strings), for a `string` input. */
  enum?: string[]
}

/**
 * An editing mode contribution (FR-12, AD-7): a way of drawing the same file text, such as live
 * preview. `id` is the full contribution ID, `<pluginId>:<name>`; `title` is what the View menu
 * shows. The plugin attaches the mode's extension set with `api.editor.registerMode`.
 */
export interface EditingModeContribution {
  id: string
  title: string
  /**
   * File extensions (lowercase, no dot, 1 to 4, each also declared in the plugin's
   * `documentTypes`) this mode draws. A mode with `extensions` applies automatically while a file
   * of that type is open, is never listed in the View menu, and never applies to any other file.
   * Without it, the mode is a choice for markdown documents. Added in 0.69.0.
   *
   * @example
   * // manifest.json: { "contributes": { "editingModes": [{ "id": "script:screenplay", "title": "Screenplay", "extensions": ["fountain"] }] } }
   * const mode: EditingModeContribution = { id: 'script:screenplay', title: 'Screenplay', extensions: ['fountain'] }
   */
  extensions?: string[]
}

/**
 * A mode's CodeMirror 6 extension set: a CM6 `Extension` handed to the editor as-is (the
 * raw-CM6 escape hatch, unstable and unenforced). Typed `unknown` so `@veneer/api` takes no
 * CodeMirror dependency. A mode must only draw: decorations, widgets, view plugins, themes
 * (AD-7). It must not change the text or override the base editor (read-only, spellcheck
 * attributes, keymaps, theme), even though raw CM6 makes that possible.
 */
export type EditingModeExtension = unknown

/**
 * A fenced-block renderer contribution (Story 9.4, AD-19): a plugin that draws fenced code
 * blocks of some languages. `id` is the full contribution ID, `<pluginId>:<name>`. `languages`
 * lists info-string languages (lowercase, as written after the opening fence, e.g. `mermaid`),
 * or is `["*"]` for every fenced block. A block goes to the most specific declaration: a
 * language named by one renderer beats `"*"`; among equals the first registered wins. The plugin
 * attaches the handler with `api.editor.registerBlockRenderer`; declare an activation event
 * (such as `app:started`) so it is loaded before blocks need it.
 */
export interface BlockRendererContribution {
  id: string
  languages: string[]
}

/** The fenced block a renderer is asked to draw. The text is never changed by a renderer. */
export interface BlockInfo {
  /** The info string's first word, lowercased; empty for a bare fence. */
  language: string
  /** The code between the fences, `\n` line endings, no trailing newline. */
  text: string
  /** Which Veneer theme is showing, so a diagram can pick its colors. */
  theme: 'light' | 'dark'
}

/** The syntax token names a `tokens` result may use; each maps to `--vn-syntax-<token>`. */
export const BLOCK_TOKENS = [
  'keyword',
  'string',
  'comment',
  'number',
  'function',
  'type',
  'variable',
  'operator',
  'punctuation',
  'tag',
  'attribute'
] as const

export type BlockToken = (typeof BLOCK_TOKENS)[number]

/** A token over `from`..`to`, offsets into `BlockInfo.text`. */
export interface BlockTokenSpan {
  from: number
  to: number
  token: BlockToken
}

/**
 * What a renderer returns for a block (AD-19, AD-4): `tokens` colors the block's real text, which
 * stays editable; `html` replaces the block with a picture while the cursor is outside it, and
 * the kernel sanitizes it (AD-16) so a plugin never touches the page's DOM; `svg` does the same
 * for a drawing, through `api.resources.sanitizeSvg`, which keeps the styling an SVG needs (its
 * `<style>` and `style`, ids) and drops anything that could load or run; `null` leaves the block
 * plain. Invalid spans are dropped.
 */
export type BlockResult =
  | { kind: 'tokens'; tokens: BlockTokenSpan[] }
  | { kind: 'html'; html: string }
  | { kind: 'svg'; svg: string }
  | null

/**
 * A renderer's handler. It runs after the editor is idle, only for blocks in or near the
 * viewport, and is aborted through `signal` after `BLOCK_RENDER_TIMEOUT_MS`. A throw, a
 * rejection, or a timeout leaves the plain block and raises one kernel notice naming the plugin.
 */
export type BlockRenderer = (
  block: BlockInfo,
  signal: AbortSignal
) => BlockResult | Promise<BlockResult>

/** How long a renderer may take before the plain block stays and the failure is reported. */
export const BLOCK_RENDER_TIMEOUT_MS = 2000

/** One available renderer as the kernel hands it to the editor (`EditorHost.setBlockRenderers`). */
export interface BlockRendererEntry {
  id: string
  languages: string[]
  render: BlockRenderer
  /** Called at most once per renderer per session with a failure; the kernel raises the notice. */
  report(err: unknown): void
}

/** How a syntax match or view is dressed: a quiet chip, faint text, a superscript, or (API 0.87.0) `above`: the match drawn small and muted above the text after it, taking no width on the line (a chord over a lyric; the raw text shows while the caret is on it). */
export type SyntaxLook = 'plain' | 'chip' | 'faint' | 'superscript' | 'above'

/** The values `SyntaxContribution.look` and `SyntaxView.look` may take. */
export const SYNTAX_LOOKS = ['plain', 'chip', 'faint', 'superscript', 'above'] as const

/**
 * A syntax contribution (Story 22.4, AD-5, AD-7): a pattern the editor draws in the page, so a
 * plugin can add markup (`#tags`, `%%comments%%`, `$math$`) without touching the editor. Declared
 * in `contributes.syntax`; the kernel runs the patterns over the lines in view, never inside code,
 * front matter, or comments the core draws, and (unless the entry sets `inHtml`) never inside HTML,
 * and only off the caret (the text under the caret always shows as source). The text in the file never changes. A pattern that does not compile, or
 * is too slow on a test string, is dropped with a notice naming the plugin. Declare an activation
 * event (such as `app:started`) so the plugin is loaded before the page is drawn.
 *
 * - `inline` matches within one line. `pattern` is a JavaScript regular expression source; the
 *   kernel sets the flags (`u`, with capture indices).
 * - `line` matches a whole line (anchor it with `^` and `$`).
 * - `block` spans lines: `pattern` matches the opening line and `end` the closing line (they may
 *   be the same line for a one-line span; a block that is never closed does not match).
 *
 * `hide` lists capture groups (1 is the first) to hide off the caret. `token` colors the match
 * (`--vn-*`, or the plugin's own `--vnp-<pluginId>-*`). `look` picks a chip, faint, or superscript
 * dress. With `render: true` the plugin answers `api.editor.onRenderSyntax` with a `SyntaxView`
 * that replaces the match. A `callout` contribution adds a kind of callout (`> [!kind] Title`) the
 * core draws; it needs no `pattern`.
 */
export interface SyntaxContribution {
  /** The full contribution ID, `<pluginId>:<name>`. */
  id: string
  kind: 'inline' | 'line' | 'block'
  /** A JavaScript regular expression source; the opening pattern for a `block`. Not needed with `callout`. */
  pattern?: string
  /** The closing pattern of a `block`. */
  end?: string
  /** Capture groups to hide off the caret line. */
  hide?: number[]
  /** A `--vn-*` or `--vnp-<pluginId>-*` color token for the match. */
  token?: string
  look?: SyntaxLook
  /** True when the plugin draws the match through `api.editor.onRenderSyntax`. */
  render?: boolean
  /** A callout kind the core draws: its lower-case name, its label, and a `--vn-kind-*` tint token. */
  callout?: { kind: string; label: string; tint: string }
  /**
   * True lets an `inline` or `line` entry also match inside HTML the core draws (an HTML block
   * or an inline tag), such as the JSX tags of an MDX page. Code, front matter, HTML comments,
   * URLs, and wikilinks stay out of reach. Where an entry matches, the core stops drawing that
   * HTML as a widget or faint text, so the plugin's dress shows on the page's source. Refused on
   * `block` and with `callout`.
   * @example
   * { "id": "docs:jsx-tag", "kind": "inline", "pattern": "</?[A-Z][A-Za-z0-9.]*[^>]*>", "look": "chip", "inHtml": true }
   */
  inHtml?: boolean
  /**
   * A tinted region: on a `block` entry, a `--vn-kind-*` token that washes every line from the
   * opening line to the closing line with that color and a thin rule at the left edge, on and off
   * the caret (the same look as a callout). The region does not swallow its lines: line and
   * inline entries still match inside it. Refused with `token`, `look`, `render`, and `hide`.
   * @example
   * { "id": "docs:admonition", "kind": "block", "pattern": "^:::note\\b", "end": "^:::\\s*$", "tint": "--vn-kind-note" }
   */
  tint?: string
}

/** What a syntax handler is given: the matched text and its capture groups (`''` for an unmatched group). */
export interface SyntaxMatch {
  /** The whole match, as written. */
  text: string
  /** The capture groups, in order. */
  groups: string[]
  /** Which Veneer theme is showing. */
  theme: 'light' | 'dark'
}

/**
 * What `api.editor.onRenderSyntax` returns, drawn by the kernel (AD-4, AD-16): `text` plain text,
 * `html` and `svg` through the kernel's sanitizers, `image` a document image by project-relative
 * path (optionally at `width` pixels). `title` is a hover tip; `look` dresses a text view.
 * `null` leaves the match as styled text.
 */
export type SyntaxView =
  | { kind: 'text'; text: string; title?: string; look?: SyntaxLook }
  | { kind: 'html'; html: string; title?: string }
  | { kind: 'svg'; svg: string; title?: string }
  | { kind: 'image'; path: string; width?: number; title?: string }
  | null

/** A handler that draws a rendered syntax match. A throw or a timeout leaves the styled text. */
export type SyntaxRenderer = (
  match: SyntaxMatch,
  signal: AbortSignal
) => SyntaxView | Promise<SyntaxView>

/** A handler for a click on a drawn match (a click on its widget). */
export type SyntaxClickHandler = (match: SyntaxMatch) => unknown

/** How long a syntax handler may take. */
export const SYNTAX_RENDER_TIMEOUT_MS = 2000

/** One available syntax contribution as the kernel hands it to the editor (`EditorHost.setSyntax`). */
export interface SyntaxEntry extends SyntaxContribution {
  render?: boolean
  renderer?: SyntaxRenderer
  onClick?: SyntaxClickHandler
  /** Called at most once per contribution per session with a failure; the kernel raises the notice. */
  report(err: unknown): void
}

/** A setting's value as stored: settings are flat JSON scalars (FR-44). */
export type SettingValue = boolean | number | string

/**
 * The control the kernel draws for a setting (FR-44, AD-4): `boolean` a switch, `string` and
 * `number` a text field (written on blur or Enter), `enum` a menu of `options`, `folder` the
 * path plus a "Choose…" button that opens the native folder picker.
 */
export type SettingType = 'boolean' | 'string' | 'number' | 'enum' | 'folder'

/**
 * Where a setting can be set (FR-26): `user` in `userData/settings.json`, `project` in the open
 * project's `.veneer/config.json`, `both` in either, the project value winning.
 */
export type SettingScope = 'user' | 'project' | 'both'

/** One choice of an `enum` setting. */
export interface SettingOption {
  value: string
  label: string
}

/**
 * A setting contribution (FR-44, AD-5). `id` is the full contribution ID, `<pluginId>:<name>`.
 * The kernel draws the control from this declaration alone; plugins never draw settings UI.
 * `default` must match `type` (an `enum` default is one of `options`; a `folder` default is a
 * path, or `''` for none).
 */
export interface SettingContribution {
  id: string
  type: SettingType
  default: SettingValue
  label: string
  description?: string
  /**
   * A page of this plugin's settings in the Settings sidebar, such as `Appearance`. Settings with
   * the same category (up to 40 characters) share a page, listed under the plugin's name; settings
   * with none stay on the plugin's own page. Optional, and a plugin with few settings can skip it.
   */
  category?: string
  scope: SettingScope
  /** Required for `enum`, and only allowed there. */
  options?: SettingOption[]
  /** True when this feature needs an AI model; hidden while AI features are off. */
  usesAI?: boolean
  /** Shown only on macOS (Story 17.8): for a setting about a macOS feature. */
  macOnly?: boolean
  /**
   * Shown at the Project level of Settings only while the open project's type, or a type it
   * extends, is one of these: a project type ID such as `screenplay/screenplay`, or a list of 1 to
   * 8. A page left with no setting is hidden, and search follows the same rule. The User level
   * still lists the setting, so a default can be set before such a project is opened. Without it
   * the setting shows in every project. Same meaning as `CommandContribution.projectType`. Added
   * in 0.101.0.
   *
   * @example
   * // manifest.json: { "id": "notes:rhyme-scheme", "type": "string", "default": "ABAB", "label": "Rhyme scheme", "scope": "both", "projectType": ["verse/poetry", "verse/lyrics"] }
   * const setting: Pick<SettingContribution, 'id' | 'projectType'> = { id: 'notes:rhyme-scheme', projectType: ['verse/poetry', 'verse/lyrics'] }
   */
  projectType?: string | string[]
}

/**
 * Reads this plugin's own declared settings (FR-44, FR-26). The value is layered: the
 * declaration's default, then the open project type's default (Story 7.4), then the user value,
 * then the project value, the most specific winning. Plugins never write settings; the writer changes them in the settings surface.
 */
export interface SettingsApi {
  /**
   * The setting's current value, read fresh. Rejects `plugin/undeclared-contribution` for an
   * ID this plugin's manifest doesn't declare, including another plugin's. The one exception
   * (0.55.0): `editor:typewriter-mode` and `editor:focus-mode`, the page's view modes, which any
   * plugin may read (never write; `api.commands.run` toggles them), so a plugin can turn one on
   * only when it is off.
   *
   * @example
   * ```ts
   * const goal = await api.settings.get('my-plugin:daily-goal')
   * if (typeof goal === 'number') console.log(`Goal: ${goal} words`)
   * ```
   */
  get(id: string): Promise<SettingValue>
  /**
   * Fires with the ID of one of this plugin's settings whose value changed: the writer changed
   * it, or a project switch changed which value applies.
   *
   * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
   *
   * @example
   * ```ts
   * api.settings.onChanged(async (id) => {
   *   if (id === 'my-plugin:daily-goal') refresh(await api.settings.get(id))
   * })
   * ```
   */
  onChanged(listener: (id: string) => void): Disposable
}

/**
 * Where a surface lives: a side panel, or `modal`, a large surface centered over the dimmed
 * page, summoned and dismissed like Settings (Story 9.22), or `page`, a full-size surface over
 * the editor area with the open document waiting underneath (Story 87.1). Only one page shows at
 * a time; Esc, its Close button, `surfaces.close`, a document opening, or a project switch takes
 * the writer back to the text.
 */
export type SurfaceSide = 'left' | 'right' | 'modal' | 'page'

/** What a panel is about: the whole `project` (left by default) or the current `file` (right). */
export type SurfaceScope = 'project' | 'file'

/**
 * A side-panel surface contribution (FR-7, AD-4, AD-15). `id` is the full contribution ID,
 * `<pluginId>:<name>`; `title` names it for assistive tech and tooltips; `icon` is a Lucide icon
 * name in kebab case (`"folder"`, `"list-tree"`), which the kernel draws as the surface's tab (an
 * unknown name gets a generic icon); `side` is the panel it opens in. The kernel draws the
 * panel frame, the tab, and the rows; the plugin only hands it a view (`api.surfaces.setView`).
 */
export interface SurfaceContribution {
  id: string
  title: string
  icon: string
  /**
   * The panel it opens in. Optional since 0.49.0 (Story 20.1): leave it out and `scope` picks the
   * default (`project` is left, `file` is right). A surface with neither is refused. When both
   * are given, `side` wins. The writer can still move a panel, and the move is remembered.
   */
  side?: SurfaceSide
  /**
   * Whether the panel is about the whole project (`project`: left, like Files and Search) or the
   * file being written (`file`: right, like Outline and Properties). With no `side`, this sets
   * where the panel first opens; with a `side`, it only describes the panel. Added in 0.49.0.
   *
   * @example
   * // manifest.json: { "id": "notes:days", "title": "Days", "icon": "calendar", "scope": "project" }
   * const scope: SurfaceScope = 'project'
   */
  scope?: SurfaceScope
  /**
   * `wide` (Story 9.23) opens the panel at twice a side's default width, for cards, while the
   * writer has never sized that side. Once they drag an edge, every panel on the side uses their
   * width, wide ones too; a double-click on the edge goes back. Default `normal`.
   */
  width?: SurfaceWidth
  /**
   * Opening a row (Enter or a click) keeps the panel open and focus where it is (Story 17.4), so
   * a list of hits can be stepped through: Enter opens the highlighted row and moves the
   * highlight to the next one, Shift+Enter to the previous (stopping at the ends). Esc closes the
   * panel as usual. Default false: opening closes a floating panel and returns the caret.
   */
  stayOpenOnOpen?: boolean
  /**
   * The panel stays while the writer works in the page, for a panel that follows what they do
   * there. Clicking or typing in the page does not close it (its close button, sidebar toggle, and
   * Esc in it do). It lies over the page like any panel: only a pinned side moves the text. It is
   * not a pin, and the writer's pins and other panels are unchanged. Left and right panels only.
   * Default false. Added in 0.110.0.
   *
   * @example
   * // manifest.json: { "id": "guide:guide", "title": "Guide", "icon": "list-checks", "side": "right", "staysOpen": true }
   * const stays: boolean = true
   */
  staysOpen?: boolean
  /**
   * A tree whose rows are project paths takes a drop on a folder row (or the empty space, the top
   * level) as "move it there": `onReorder` then hears a `parentId` for the folder. Default false.
   * Added in 0.73.0.
   *
   * @example
   * // manifest.json: { "id": "docs:tree", "title": "Docs", "icon": "folder", "scope": "project", "acceptsFolderDrops": true }
   * const accepts: boolean = true
   */
  acceptsFolderDrops?: boolean
  /** Actions on the surface's rows, drawn and run by the kernel (Story 2.8, AD-4). */
  rowActions?: RowActionContribution[]
  /**
   * Show this panel only in a project of this type (a full id, `<pluginId>/<type>`) or a type
   * that `extends` it. In a project with another type, or none, its tab is not drawn. Commands
   * are not gated. Added in 0.58.0.
   *
   * @example
   * // manifest.json: { "id": "notes:board", "title": "Board", "icon": "kanban", "scope": "project", "projectType": "notes/notes-project" }
   * const type: string = 'notes/notes-project'
   */
  projectType?: string
  /**
   * Show this panel (and its "Show X" palette entry) only while the open document's extension is
   * one of these: 1 to 4 lowercase extensions, never `md` or `markdown`. With no document open
   * its tab is not drawn. A panel that was open comes back when such a document shows again.
   * Added in 0.75.0.
   *
   * @example
   * // manifest.json: { "id": "script:scenes", "title": "Scenes", "icon": "list", "extensions": ["fountain"] }
   * const surface: Pick<SurfaceContribution, 'extensions'> = { extensions: ['fountain'] }
   */
  extensions?: string[]
  /** True when this feature needs an AI model; hidden while AI features are off. */
  usesAI?: boolean
  /**
   * Makes this the main panel for a kind of project: the kernel draws up to four of the project's
   * panel buttons (`ProjectMenuPlace.panel`) at its top, with More for the rest. Added in 0.111.0.
   *
   * @example
   * // manifest.json: { "id": "docs:tree", "title": "Docs", "icon": "folder", "scope": "project", "mainPanel": { "projectType": "docs/site" } }
   * const main: MainPanel = { projectType: 'docs/site' }
   */
  mainPanel?: MainPanel
}

/** How wide a surface's panel opens (`SurfaceContribution.width`). */
export type SurfaceWidth = 'normal' | 'wide'

/** What a row stands for, so the kernel knows which row actions apply (`ViewItem.kind`). */
export type RowKind = 'file' | 'image' | 'folder'

/** Where a row action applies: a kind of row, or `root`, the view's empty space. */
export type RowActionTarget = RowKind | 'root'

/**
 * How the kernel asks for a row action's value (AD-4): plugins never draw an input or a
 * confirmation.
 * - `name`: the row's label becomes a text field holding it, the part before an image's
 *   extension selected; Enter or a click away commits, Esc cancels. The value is the new name.
 * - `new-name`: an empty field in a new row inside the target folder: the folder row it was
 *   started on, else the started row's folder, else the root. The value is the name typed.
 * - `folder`: the palette card lists the root (`''`) and every folder row except the row
 *   itself, its descendants, and its parent; the value is the picked folder row's ID.
 * - `confirm`: the row reads `prompt`, with "↵ <verb> · esc cancel" beside it; Enter confirms
 *   and there is no value.
 * - `none` (Story 17.1): the action runs at once from the menu or its key, with no field and no
 *   confirmation, and there is no value. For harmless actions such as copying a path.
 * An empty or unchanged name, Esc, or a click away from a confirmation does nothing; a name
 * with a `/` is refused with a notice.
 */
export type RowActionInput = 'name' | 'new-name' | 'folder' | 'confirm' | 'none'

/**
 * A row action contribution (FR-10, AD-4, AD-5), declared in a surface's `rowActions`. `id` is
 * `<pluginId>:<name>`; `title` labels it in the row's native right-click menu; `appliesTo`
 * says which rows offer it; `key` (optional, an accelerator such as `F2`, `Cmd+Backspace`, or
 * `Shift+Cmd+M`) starts it on the focused row while the panel has focus, and needs a modifier
 * unless it is a function key, so letters still filter. `prompt` is the confirmation's or the
 * folder card's text, with `{name}` standing for the row's label (default: the title); `verb`
 * is the confirmation hint's word (default `confirm`).
 */
export interface RowActionContribution {
  id: string
  title: string
  input: RowActionInput
  appliesTo: RowActionTarget[]
  key?: string
  prompt?: string
  verb?: string
  /**
   * Also draw this action as a small icon button at the right end of each row it applies to
   * (Story 87.1). It shows while the pointer is over the row or the row is highlighted, never
   * otherwise. Only an action with `input: 'none'` may have one; at most one button is drawn per
   * row (a second declared one stays in the menu). `icon` is a Lucide name in kebab case.
   */
  button?: { icon: string }
  /**
   * Set by the kernel, never in a manifest: the ID of the plugin that contributed this action to
   * a surface it does not own (`contributes.rowActions`). Absent on the owner's own actions.
   */
  contributedBy?: string
}

/**
 * A row action a plugin adds to a surface another plugin owns (Story 17.1, AD-5), declared in
 * `contributes.rowActions` with the `surface` it targets (for the Files panel, `files:tree`). It
 * is a `RowActionContribution` limited to the `confirm` and `none` inputs, since the other inputs
 * drive the owner's tree. The kernel lists it after the owner's items, and the contributing plugin
 * handles it with `api.surfaces.onRowAction(surface, handler)`; the handler gets the row's ID (for
 * the Files panel, the project-relative path, which `api.vault` takes). Turning the plugin off
 * removes it.
 */
export interface ContributedRowAction extends RowActionContribution {
  surface: string
}

/**
 * A row action's handler: `rowId` is the row it was started on (`''` for the root); `value` is
 * what the kernel asked for (see `RowActionInput`). It may resolve to the ID of a row to focus
 * afterwards, e.g. the renamed row's new ID. A rejection keeps a name field open; a vault
 * refusal from `api.vault` already raised the kernel's notice.
 */
export type RowActionHandler = (actionId: string, rowId: string, value?: string) => unknown

/**
 * A top-bar button a plugin offers (FR-53, AD-15, UX-DR7). `id` is `<pluginId>:<name>`; `title`
 * names it in its tooltip and in the "Show in top bar" checklist; `icon` is a Lucide name drawn
 * like a surface's. Exactly one target, declared in the same manifest: `surface` opens that
 * surface's side with it selected (or closes the side when it already shows there); `command`
 * runs that command. The button stays hidden until the writer turns it on, and the plugin is
 * never told whether it is shown.
 */
export interface TopBarButtonContribution {
  id: string
  title: string
  icon: string
  surface?: string
  command?: string
  /** True when this feature needs an AI model; hidden while AI features are off. */
  usesAI?: boolean
}

/** One row of a list or tree view. `id` is what `onOpen` handlers receive. */
/** `ViewItem.role`: what kind of thing a panel row is (0.81.0). */
export type ViewItemRole = 'heading' | 'text' | 'note'

/** The values `ViewItem.role` takes; the kernel ignores any other. */
export const VIEW_ITEM_ROLES: readonly ViewItemRole[] = ['heading', 'text', 'note']

export interface ViewItem {
  id: string
  label: string
  /** A tree row's children; the kernel indents them and collapses them with Left/Right. */
  children?: ViewItem[]
  /**
   * The IDs of the surface's row actions (its own or contributed ones) not offered on this row
   * right now, e.g. "Sort by Name" on a folder with no manual order. The manifest still declares
   * every action; this only says which don't apply to this row. An unknown ID is ignored, and a
   * hidden action can't be started from its key either.
   */
  hideActions?: string[]
  /**
   * A group row, like a folder: Enter or a click expands or collapses it instead of opening it,
   * and the panel stays open. `onOpen` never receives a group row's ID.
   */
  group?: boolean
  /**
   * Whether a tree row with children starts expanded (default true). Read only the first time
   * the kernel sees the row's ID; after that, the writer's own toggles win.
   */
  expanded?: boolean
  /** What the row stands for; the surface's row actions for that kind apply to it. */
  kind?: RowKind
  /**
   * False when Enter or a click only selects the row: the panel stays and `onOpen` never gets
   * it (an image in Files). Default true.
   */
  opens?: boolean
  /**
   * True keeps the panel open when the row is opened (Story 29.3): `onOpen` still gets it, and
   * the plugin shows what it likes, e.g. a folder that turns the panel into its own cards.
   * Default false: a floating panel closes after the row opens.
   */
  keepsPanel?: boolean
  /**
   * A second line in quieter, smaller text under the label (a search hit's snippet, Story
   * 2.10). A row with an empty `label` shows only its detail.
   */
  detail?: string
  /**
   * True draws the row as a small button with its label, on its own line, with `detail` as a
   * caption under it, for an action that sits in a list ("Check for AI writing"). Pressing it
   * reaches `onOpen` like any row and keeps the panel open. It is a stop in the row list: Up and
   * Down reach it and Enter presses it. Cards ignore it. Added in 0.70.0.
   */
  button?: boolean
  /**
   * What kind of thing the row is, so a panel doesn't read as one wall of text. `'heading'`: a
   * section title (semibold, a step larger, space above), not clickable unless `opens` is set.
   * `'text'`: body to read (the reading face, a comfortable line height, wraps fully, never a
   * button). `'note'`: an instruction or explanation (smaller, muted, set in on a soft tint, an
   * aside). Without `role` the row draws as before. Unknown values are ignored. Added in 0.81.0.
   */
  role?: ViewItemRole
  /**
   * Consecutive rows sharing the same `section` value draw on one soft tinted block, so a group
   * reads as one thing; a `heading` row in it titles it. Rows with no `section` draw as before.
   * Added in 0.81.0.
   */
  section?: string
  /**
   * With `button`: consecutive inline buttons share one wrapping line (a button row) instead of
   * one line each, and `detail` becomes the button's tooltip rather than a caption. Left and
   * Right move between them. Added in 0.81.0.
   */
  inline?: boolean
  /** With `button` and `inline`: draws the button with the accent fill; the others stay quiet. Added in 0.81.0. */
  primary?: boolean
  /**
   * A number from 0 to 1 (others are clamped): the kernel draws a thin fill bar under the row's text,
   * so a plugin shows a score or a share without drawing bars from block characters. It never
   * animates. Cards ignore it. Added in 0.70.0.
   */
  meter?: number
  /** Spans of `detail` (`[from, to]` offsets) drawn on the accent tint, e.g. matched words. */
  marks?: [number, number][]
  /**
   * A list row's indent level (Story 2.11): an integer 0 to `MAX_LIST_DEPTH`, each level
   * indenting the row 10px, like an Outline heading under H1. Others are clamped; a tree
   * ignores it (its rows indent by nesting). Default 0.
   */
  depth?: number
  /**
   * A picture for a card (Story 9.23, `ItemsView.layout: 'cards'`): a path to an image inside
   * the project, such as `images/mara.png`. Remote URLs, `data:` URLs, files outside the
   * project, and missing files draw no picture. Rows ignore it.
   */
  image?: string
  /**
   * A card's synopsis (Story 29.1): a few sentences drawn under the title, clamped to four
   * lines. Rows ignore it.
   */
  synopsis?: string
  /**
   * A card's label, such as a status: a color bar on the card's leading edge and the text first
   * in the tag row. `color` is a number 1 to 6 (the `--vn-label-*` tokens); without one the
   * host picks a color from the text, the same each time. Rows ignore it.
   */
  cardLabel?: CardLabel
  /** A card's tags, small chips under the synopsis. The first three show. Rows ignore them. */
  tags?: string[]
  /**
   * Offers a Second opinion on this row's work (a saved report, say). The kernel draws the row as
   * its own "Second opinion" button, keeps the panel open, and never passes the press to
   * `onOpen`: it asks the Second opinion model, then the first model, in the chat. The plugin
   * sends nothing itself; the writer's press does, after the send question. An offer with no
   * work is ignored. Lists only; cards ignore it. Added in 0.98.0.
   */
  secondOpinion?: SecondOpinionOffer
  /**
   * What the writer may edit on the card. `synopsis: true` lets a double-click on the synopsis
   * (or Enter on a focused card) open a text field; the new text reaches
   * `api.surfaces.onItemEdit`.
   */
  editable?: { synopsis?: boolean }
  /**
   * Draws a checkbox at the start of the row (after a tree's arrow, before the label) when it is
   * `true` or `false`; unset draws none. The box is its own click target: it calls
   * `api.surfaces.onCheck` and never opens the row, while the label still opens it. Space on a
   * highlighted row that has `checked` toggles it too. The kernel shows the new state at once and
   * keeps it until the plugin's next view, which wins. Lists and trees; cards ignore it. Added in
   * 0.105.0.
   */
  checked?: boolean
}

/**
 * What a row hands the kernel so the writer can ask for a Second opinion on it (0.98.0): the ask
 * the work answered, the work itself (a saved report's text, say), and optionally the context the
 * first model had. Nothing is sent when a plugin sets it: the kernel draws a "Second opinion"
 * button on that row, and only the writer pressing it starts the review, after the same send
 * question as the chat's own button.
 *
 * @example
 * ```ts
 * const offer: SecondOpinionOffer = {
 *   request: 'Check this draft for AI writing',
 *   work: 'Sapling scored it 82% likely AI. Flagged: "First, it is important to note".'
 * }
 * api.surfaces.setView('my-plugin:panel', {
 *   kind: 'list',
 *   items: [{ id: 'second', label: '', secondOpinion: offer }]
 * })
 * ```
 */
export interface SecondOpinionOffer {
  /** What the writer (or the plugin) asked for, as the first model was given it. */
  request: string
  /** The work to review, plain text; up to 30,000 characters (more is cut). */
  work: string
  /** The context the first model had, if any; up to 6,000 characters. */
  context?: string
}

/** `ViewItem.cardLabel`: a card's label text and an optional color number from 1 to 6. */
export interface CardLabel {
  text: string
  color?: 1 | 2 | 3 | 4 | 5 | 6
}

/** The most tags a card shows. */
export const MAX_CARD_TAGS = 3

/** The deepest `ViewItem.depth` a list row can take (six heading levels: 0 to 5). */
export const MAX_LIST_DEPTH = 5

/** A button a view offers beside its rows, e.g. "Open its folder as a project". */
export interface SurfaceAction {
  id: string
  label: string
}

/**
 * What a list or tree view shows besides rows (UX-DR10): `text` when it has no rows (say
 * "No documents yet."), and `action` as a button under the rows, shown whether or not there are
 * rows. Pressing it calls the surface's `onAction` handlers with its ID.
 */
export interface ViewEmptyState {
  text: string
  action?: SurfaceAction
}

/**
 * A view the kernel draws (AD-4): rows, keyboard, filtering, and focus are the kernel's. `list`
 * ignores `children`. `selectedId` marks the row that stands for "here" (the open file, the
 * current heading); the panel opens with focus on it.
 */
export interface ItemsView {
  kind: 'list' | 'tree'
  items: ViewItem[]
  /**
   * Like `ViewItem.hideActions`, for the root (the empty space of the panel, where a row action
   * runs with an empty row ID): the IDs of row actions not offered there right now.
   */
  rootHideActions?: string[]
  selectedId?: string
  /**
   * `cards` (Story 9.23) draws the items as a grid of cards (picture, label, one line of
   * `detail`) when the panel is at least 360px wide, and as rows when it is narrower. Default
   * `rows`. Keyboard, filtering, and row actions work the same either way. Card groups (Epic
   * 46.2, 0.64.0): in a `tree` view, an item with `group: true` and `children` draws as a heading
   * across the grid with its children as cards under it (a chapter and its scenes). Clicking the
   * heading collapses it (`expanded`), and with `reorderable` a card moves among its group's
   * cards, or into another group, which reaches `surfaces.onReorder` with the new `parentId`.
   */
  layout?: 'rows' | 'cards'
  /**
   * With `layout: 'cards'`, true draws cards however narrow the panel is (Story 29.3): one
   * column below 520px, two from there. Default false: a panel under 360px draws rows.
   */
  cardsWhenNarrow?: boolean
  /**
   * True lets the writer rearrange the rows among their siblings (Story 9.24): drag a row, or
   * press Alt+Up / Alt+Down on the highlighted one. The kernel reorders nothing itself; each move
   * reaches `api.surfaces.onReorder`, and the view the plugin sets next is the truth. Off while
   * the writer's type-to-filter is active.
   */
  reorderable?: boolean
  empty?: ViewEmptyState
  /**
   * A text field the kernel draws above the rows (Story 2.10), e.g. a search box. Typing goes
   * to it, not to filtering the rows; each change reaches `api.surfaces.onInput`. `value` is
   * what the field holds: the kernel adopts it whenever a view brings a value different from
   * the previous view's, so a plugin clears the field by handing over `''`. Opening the panel
   * focuses the field; Down and Up move between it and the rows, and Enter in it opens the
   * highlighted row.
   */
  input?: ViewInput
  /** Quiet text under the rows, shown whether or not there are rows. */
  note?: string
  /**
   * A small text button drawn after `note` (Epic 41), for something the note is about, such as
   * "Stop" beside "Searching…". Pressing it reaches `api.surfaces.onAction(surfaceId, id)`.
   * It is drawn only while `note` is set.
   */
  noteAction?: { id: string; label: string }
}

/**
 * A row move asked for in a `reorderable` view. `beforeId` is the sibling the row now sits
 * before, or null for the end of its siblings; `parentId` is the parent row's ID, or null at the
 * top level. A row only moves among its siblings.
 */
export interface ReorderEvent {
  movedId: string
  beforeId: string | null
  parentId: string | null
}

/** `ItemsView.input`: the field's placeholder and value. */
export interface ViewInput {
  placeholder: string
  value: string
}

/**
 * The raw-DOM escape hatch (AD-4). @unstable: may change or go away in any minor version.
 * The kernel still owns the frame, tabs, Esc, open/close, and width; `mount` fills the element
 * it is given (style only with `--vn-*` variables) and may return a disposable that runs when the
 * view is replaced or the panel unmounts. Typing in the focused panel calls `filter` with the
 * whole query, Up/Down call `move(-1 | 1)`, Enter calls `activate`.
 */
export interface DomView {
  kind: 'dom'
  mount(element: HTMLElement): Disposable | void
  filter?(query: string): void
  move?(delta: number): void
  activate?(): void
}

/**
 * Two panes (Story 9.22): a list or tree on the left and any detail on the right, for a tool
 * that is a list plus a detail (characters and a character's form). Row opens in the list
 * reach `onOpen`, and the plugin sets a new view with the new detail. Keyboard focus and
 * filtering belong to the list. Drawn in a modal surface; a side panel draws the list only.
 */
export interface SplitView {
  kind: 'split'
  list: ItemsView
  detail: ItemsView | DomView | FormView | DiffView | ReadView
}

/** The kinds of field a `FormView` draws (Story 9.25). */
export type FormFieldType =
  'text' | 'longtext' | 'number' | 'date' | 'choice' | 'tags' | 'toggle' | 'document' | 'checklist'

/**
 * A form field's value: a string for `text`, `longtext`, `date`, and `choice` (a date is
 * `YYYY-MM-DD`); a number or null for `number`; a string array for `tags` and `checklist` (the
 * `value`s of the ticked items); a boolean for `toggle`; an API path or null for `document`.
 */
export type FormValue = string | number | boolean | string[] | null

/** The most items one `checklist` field draws; more are cut, with a line saying so. */
export const MAX_CHECKLIST_ITEMS = 5000

/** One tick box of a `checklist` field (0.107.0). */
export interface ChecklistItem {
  /** What the field's value holds when this item is ticked. Unique within the field. */
  value: string
  /** The text beside the tick box. */
  label: string
  /**
   * A heading to list this item under (a folder, a source). Items with no group come first, with
   * no heading; each group has its own tick box that ticks or unticks all of its items.
   */
  group?: string
  /** A quiet second line in the caption type (a site, a size). */
  detail?: string
}

/** One typed field of a `FormView`. */
export interface FormField {
  /** Unique within the form; reaches `onFormChange` and the submit values. */
  id: string
  type: FormFieldType
  label: string
  /** A line under the field in the caption type. */
  hint?: string
  /**
   * Makes the hint a link: clicking it reaches `api.surfaces.onAction` with this action ID (Story
   * 13.3). Ignored without a `hint`.
   */
  hintAction?: string
  value: FormValue
  /** Shown under the field in the emphasis color; the plugin sets and clears it. */
  error?: string
  /** The choices of a `choice` field. */
  options?: { value: string; label: string }[]
  placeholder?: string
  /**
   * Values offered as the writer types in a `text` or `tags` field. The field still takes any
   * value. Added in 0.68.0.
   */
  suggestions?: string[]
  /**
   * The tick boxes of a `checklist` field, drawn in the order given under one heading per
   * `group`. Each heading shows "n of m" ticked and opens and closes. With more than 12 items a
   * filter line appears above the list. At most 5,000 items (`MAX_CHECKLIST_ITEMS`). Added in
   * 0.107.0.
   *
   * @example
   * ```ts
   * const field: FormField = {
   *   id: 'samples',
   *   type: 'checklist',
   *   label: 'Pieces to learn from',
   *   value: ['posts/one.md'],
   *   items: [
   *     { value: 'posts/one.md', label: 'one.md', group: 'posts' },
   *     { value: 'posts/two.md', label: 'two.md', group: 'posts', detail: '1,200 words' }
   *   ],
   *   open: ['posts']
   * }
   * ```
   */
  items?: ChecklistItem[]
  /**
   * The `group`s a `checklist` draws open at first. A group holding a ticked item is always open.
   * Added in 0.107.0.
   */
  open?: string[]
  /**
   * A small button the kernel draws under the field, after its hint, for something the field is
   * about, such as "Add a folder" under a list of files. Pressing it reaches
   * `api.surfaces.onAction(surfaceId, id)`. `hintAction` draws a link and stays for navigation
   * only. Added in 0.107.0.
   *
   * @example
   * ```ts
   * const field: FormField = {
   *   id: 'folders',
   *   type: 'checklist',
   *   label: 'From your folders',
   *   value: [],
   *   items: [],
   *   action: { id: 'add-folder', label: 'Add a folder' }
   * }
   * ```
   */
  action?: { id: string; label: string }
}

/**
 * A form (Story 9.25): typed fields the kernel draws, so a plugin never draws its own inputs
 * (AD-4). Each change reaches `api.surfaces.onFormChange`; Cmd+Enter or the submit button
 * (shown only with `submitLabel`) reaches `api.surfaces.onFormSubmit`. The kernel never applies
 * a value itself: the plugin sets the next view. The writer's in-progress text stays in a field
 * until a view brings a different `value` for it. Works in a panel, the modal, and a split's detail.
 */
export interface FormView {
  kind: 'form'
  fields: FormField[]
  submitLabel?: string
  /** A line above the fields. */
  note?: string
  /**
   * A small button the kernel draws above the fields (Story 58.10), for something the whole form is
   * about, such as "Edit in page" on a form of front matter. Pressing it reaches
   * `api.surfaces.onAction(surfaceId, id)`. Added in 0.70.0.
   */
  noteAction?: { id: string; label: string }
}

/**
 * One piece of a `DiffView`: a `wordDiff` segment, with an optional `id` on the insert and
 * delete segments that make up one change. Neighbouring segments with the same `id` are one
 * change, so a replaced word (a delete then an insert) is accepted or rejected as one.
 */
export interface DiffSegment extends WordDiffSegment {
  /** Names the change this segment belongs to; ignored on `equal` segments. */
  id?: string
}

/**
 * A diff (Story 9.16): the segments of `wordDiff`, drawn in the page's type. Insertions sit on
 * the `change` kind tint and are underlined; deletions sit on the `flag` tint and are struck
 * through (a plugin never passes a color). A change with an `id` shows Accept and Reject; they
 * reach `api.surfaces.onDiffAction` with that ID. The kernel applies nothing itself: the plugin
 * sets the next view. The text scrolls and selects like any other. Works in a panel, the modal,
 * and a split's detail.
 */
export interface DiffView {
  kind: 'diff'
  segments: DiffSegment[]
  /** A line above the diff in the caption type. */
  note?: string
}

/** What the writer chose on a change in a `DiffView`. */
export type DiffAction = 'accept' | 'reject'

/** One section of a `ReadView`. */
export interface ReadSection {
  /** Unique within the view; it reaches `surfaces.onOpen` when the writer opens the section. */
  id: string
  /** A quiet heading above the section; clicking it opens the section. */
  title?: string
  /** The section's text as markdown, drawn with the page's reading type. */
  markdown: string
}

/**
 * A read-only view of markdown (Epic 46.2): sections drawn one after another in the page's
 * reading type, the way Help is drawn, sanitized. A section's title is a quiet heading; clicking
 * it, or double-clicking inside the section, reaches `api.surfaces.onOpen` with the section's
 * `id`, so the plugin can open that file. There is no editing and there are no marks. Best in a
 * wide modal surface (`side: "modal"`): a chapter, or the whole book, to read straight through.
 * Up to 500 sections and 3 million characters in all; more is a bad view.
 *
 * @example
 * ```ts
 * api.surfaces.setView('my-plugin:read', {
 *   kind: 'read',
 *   sections: [
 *     { id: 'one.md', title: 'The Crossing', markdown: 'The ferry was *late*.' },
 *     { id: 'two.md', title: 'The Harbor', markdown: 'Rain on the quay.' }
 *   ]
 * })
 * ```
 */
export interface ReadView {
  /** Best on the page (`side: "page"`) or in a wide modal. */
  kind: 'read'
  sections: ReadSection[]
}

/** One stretch of a teleprompter script (`PrompterView.blocks`). Added in 0.86.0. */
export interface PrompterBlock {
  /** Unique within the view. */
  id: string
  /** The words to read, as plain text (no markdown). */
  text: string
  /** A quiet line above the block, such as a section title or a speaker's name. */
  label?: string
}

/** The most blocks a `prompter` view takes. Added in 0.86.0. */
export const MAX_PROMPTER_BLOCKS = 2000
/** The most characters a `prompter` view takes in all its blocks. Added in 0.86.0. */
export const MAX_PROMPTER_CHARS = 300_000
/** The speeds, in words a minute, a `prompter` view takes. Added in 0.86.0. */
export const PROMPTER_WPM = { min: 60, max: 300 } as const

/**
 * A teleprompter (Epic 84, 0.86.0): large type on the page that the kernel scrolls by itself, at a
 * speed set in words a minute, with a countdown, a reading band, and kernel-drawn buttons (play,
 * pause, slower, faster, smaller, bigger, mirror, back to start, full screen, close). It is allowed
 * only on a page surface (`side: "page"`); on any other surface `setView` throws `plugin/bad-view`.
 * The kernel draws it in the page font and the theme's page colors, and with Reduce Motion it
 * steps a line at a time. Speed, size, and mirror the writer sets stay for the session; each open
 * starts at `wordsPerMinute` unless the writer changed it. Up to 2,000 blocks and 300,000
 * characters; `wordsPerMinute` from 60 to 300; `startAt` is the ID of the block to begin at.
 *
 * @example
 * ```ts
 * api.surfaces.setView('my-plugin:prompter', {
 *   kind: 'prompter',
 *   wordsPerMinute: 150,
 *   blocks: [
 *     { id: 'hook', label: 'Hook', text: 'I had three notes apps and I trusted none of them.' },
 *     { id: 'turn', text: 'So I deleted two.' }
 *   ]
 * })
 * await api.surfaces.show('my-plugin:prompter')
 * ```
 */
export interface PrompterView {
  kind: 'prompter'
  blocks: PrompterBlock[]
  wordsPerMinute: number
  startAt?: string
}

/** What a surface shows. */
export type SurfaceView =
  ItemsView | DomView | SplitView | FormView | DiffView | ReadView | PrompterView

/**
 * What the kernel draws at the top of a page or modal surface (`api.surfaces.setHeader`, 0.85.0).
 * `title` is 1 to 120 characters; `detail` is at most 120. A `switch` has 2 to 4 options and a
 * `value` that is one of them; `actions` has at most 4 entries, each an icon button when it has
 * an `icon` (its label is the tooltip), else a small text button. IDs are unique across the
 * switch and the actions.
 */
export interface SurfaceHeader {
  title: string
  detail?: string
  switch?: { options: { id: string; label: string }[]; value: string }
  actions?: { id: string; label: string; icon?: string }[]
}

/** A row open: the ID of the row the writer opened (Enter or click). */
export type SurfaceOpenHandler = (itemId: string) => unknown

/**
 * A plugin's side-panel surfaces (FR-7, AD-4, AD-15). Every ID must be declared in this
 * plugin's `contributes.surfaces`; others throw `plugin/undeclared-contribution`. The kernel
 * decides when a panel opens and closes; showing a surface activates its plugin first.
 */
export interface SurfacesApi {
  /**
   * Hands the kernel what the surface shows, replacing the previous view. Call it again with a
   * new view whenever the data changes. A malformed view throws `plugin/bad-view`.
   *
   * @example
   * ```ts
   * api.surfaces.setView('my-plugin:list', {
   *   kind: 'list',
   *   items: [{ id: 'a', label: 'Alpha' }, { id: 'b', label: 'Beta' }]
   * })
   * ```
   */
  setView(id: string, view: SurfaceView): void
  /**
   * Sets the header the kernel draws over a page or modal surface (Story 87.1): a title, a quiet
   * detail, a segmented switch, up to four action buttons, then Close. A switch pick or an action
   * press reaches `onAction` with the option's or action's ID; the kernel redraws the switch only
   * when you call `setHeader` again. `null` clears it (the manifest `title` shows alone). Side
   * panels ignore a header. A bad header throws `plugin/bad-view`. Added in 0.85.0.
   *
   * @example
   * ```ts
   * api.surfaces.setHeader('my-plugin:page', {
   *   title: 'Chapters',
   *   detail: '5 documents',
   *   switch: { options: [{ id: 'cards', label: 'Cards' }, { id: 'page', label: 'Page' }], value: 'cards' },
   *   actions: [{ id: 'up', label: 'Up', icon: 'arrow-up' }]
   * })
   * ```
   */
  setHeader(id: string, header: SurfaceHeader | null): void
  /**
   * Called when the writer opens a row; the floating panel has already closed. Group rows never
   * reach it: they expand and collapse.
   *
   * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
   *
   * @example
   * ```ts
   * api.surfaces.onOpen('my-plugin:list', (id) => {
   *   console.log(`Opened row ${id}`)
   * })
   * ```
   */
  onOpen(id: string, handler: SurfaceOpenHandler): Disposable
  /**
   * Called with the action's ID when the writer presses the view's `empty.action` button.
   * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
   *
   * @example
   * ```ts
   * api.surfaces.onAction('my-plugin:list', (actionId) => {
   *   if (actionId === 'my-plugin:refresh') reload()
   * })
   * ```
   */
  onAction(id: string, handler: (actionId: string) => unknown): Disposable
  /**
   * Called when the kernel wants a fresh view of the surface, e.g. before it draws it again.
   * Nothing about when or why: hand over a new view with `setView` if the data changed. A
   * first activation calls it only when `onload` handed over no view for the surface.
   *
   * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
   *
   * @example
   * ```ts
   * api.surfaces.onRefresh('my-plugin:list', async () => {
   *   api.surfaces.setView('my-plugin:list', { kind: 'list', items: await loadItems() })
   * })
   * ```
   */
  onRefresh(id: string, handler: () => unknown): Disposable
  /**
   * Called when the writer finishes one of the surface's row actions (Story 2.8): from the
   * row's right-click menu, its key, or `beginRowAction`. See `RowActionHandler`.
   *
   * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
   *
   * @example
   * ```ts
   * api.surfaces.onRowAction('my-plugin:list', async (actionId, rowId, value) => {
   *   if (actionId === 'my-plugin:new' && value) await api.vault.create(`${value}.md`)
   * })
   * ```
   */
  onRowAction(id: string, handler: RowActionHandler): Disposable
  /**
   * Starts a declared row action as if the writer had picked it on `rowId` (`''` for the
   * root): the kernel opens the surface's panel on that row and asks for the value. For
   * palette commands that act on the open document. An undeclared action throws
   * `plugin/undeclared-contribution`; a row that isn't in the view, or that the action doesn't
   * apply to, starts nothing.
   *
   * @example
   * ```ts
   * api.commands.handle('my-plugin:rename-open', () => {
   *   const { document } = api.workspace.current()
   *   if (document) api.surfaces.beginRowAction('my-plugin:list', 'my-plugin:rename', document)
   * })
   * ```
   */
  beginRowAction(id: string, actionId: string, rowId: string): void
  /**
   * Called with the whole text of the view's input field (`ItemsView.input`) each time the
   * writer changes it (Story 2.10).
   *
   * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
   *
   * @example
   * ```ts
   * api.surfaces.onInput('my-plugin:search', async (value) => {
   *   api.surfaces.setView('my-plugin:search', {
   *     kind: 'list',
   *     items: await find(value),
   *     input: { placeholder: 'Search notes', value }
   *   })
   * })
   * ```
   */
  onInput(id: string, handler: (value: string) => unknown): Disposable
  /**
   * Called when the writer moves a row in a `reorderable` view (Story 9.24), by dragging it or
   * with Alt+Up / Alt+Down. Set the next view to show the new order; a handler that sets none
   * leaves the list as it was.
   *
   * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
   *
   * @example
   * ```ts
   * const chapters = ['One', 'Two', 'Three']
   * api.surfaces.onReorder('my-plugin:chapters', ({ movedId, beforeId }) => {
   *   chapters.splice(chapters.indexOf(movedId), 1)
   *   chapters.splice(beforeId === null ? chapters.length : chapters.indexOf(beforeId), 0, movedId)
   *   api.surfaces.setView('my-plugin:chapters', {
   *     kind: 'list',
   *     reorderable: true,
   *     items: chapters.map((c) => ({ id: c, label: c }))
   *   })
   * })
   * ```
   */
  onReorder(id: string, handler: (event: ReorderEvent) => unknown): Disposable
  /**
   * Called when the writer edits a card's synopsis in place (Story 29.1): double-click it, or
   * press Enter on a focused card, then Enter to save (Shift+Enter is a new line, Escape
   * cancels, leaving the field saves). Only items with `editable.synopsis` can be edited. The
   * value may be empty. Set the next view to show the change.
   *
   * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
   *
   * @example
   * ```ts
   * const notes = new Map<string, string>()
   * api.surfaces.onItemEdit('my-plugin:scenes', (itemId, field, value) => {
   *   if (field === 'synopsis') notes.set(itemId, value)
   * })
   * ```
   */
  onItemEdit(
    id: string,
    handler: (itemId: string, field: 'synopsis', value: string) => unknown
  ): Disposable
  /**
   * Called when the writer ticks or unticks a row's checkbox (`ViewItem.checked`, 0.105.0): click
   * the box, or press Space on a highlighted row that has one. The handler gets the row's ID and
   * the new value. Only a row whose current view has `checked` counts. Set the next view to keep
   * or change the state; the kernel shows the new value until then.
   *
   * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
   *
   * @example
   * ```ts
   * const left = new Set<string>()
   * api.surfaces.onCheck('my-plugin:files', (itemId, checked) => {
   *   if (checked) left.delete(itemId)
   *   else left.add(itemId)
   * })
   * ```
   */
  onCheck(id: string, handler: (itemId: string, checked: boolean) => unknown): Disposable
  /**
   * Called when the writer changes a field of a `form` view (Story 9.25): text fields as they
   * type (debounced), the others at once. Set the next view to change the form; a handler that
   * sets none leaves it as it was.
   *
   * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
   *
   * @example
   * ```ts
   * const character = { name: 'Mara', age: 34, hair: 'dark', tags: ['pilot'], alive: true }
   * api.surfaces.onFormChange('my-plugin:character', (fieldId, value) => {
   *   Object.assign(character, { [fieldId]: value })
   *   api.surfaces.setView('my-plugin:character', {
   *     kind: 'form',
   *     fields: [
   *       { id: 'name', type: 'text', label: 'Name', value: character.name },
   *       { id: 'age', type: 'number', label: 'Age', value: character.age },
   *       { id: 'tags', type: 'tags', label: 'Tags', value: character.tags },
   *       { id: 'alive', type: 'toggle', label: 'Alive', value: character.alive }
   *     ]
   *   })
   * })
   * ```
   */
  onFormChange(id: string, handler: (fieldId: string, value: FormValue) => unknown): Disposable
  /**
   * Called with every field's value, by field ID, when the writer submits a `form` view with
   * Cmd+Enter or the submit button (Story 9.25).
   *
   * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
   *
   * @example
   * ```ts
   * api.surfaces.onFormSubmit('my-plugin:character', (values) => {
   *   const name = values.name
   *   api.surfaces.setView('my-plugin:character', {
   *     kind: 'form',
   *     submitLabel: 'Save',
   *     fields: [
   *       {
   *         id: 'name',
   *         type: 'text',
   *         label: 'Name',
   *         value: name,
   *         error: name === '' ? 'A character needs a name.' : undefined
   *       }
   *     ]
   *   })
   * })
   * ```
   */
  onFormSubmit(id: string, handler: (values: Record<string, FormValue>) => unknown): Disposable
  /**
   * Called when the writer chooses Accept or Reject on a change of a `diff` view (Story 9.16),
   * with the action and the change's `id`. The kernel changes nothing; set the next view to
   * show what is left to decide. A click can arrive after the plugin set a newer view, so the `id`
   * may name a change that is no longer shown: ignore an `id` you don't know.
   *
   * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
   *
   * @example
   * ```ts
   * const before = 'The quick brown fox'
   * let after = 'The fast brown fox'
   * api.surfaces.onDiffAction('my-plugin:compare', (action, changeId) => {
   *   if (action === 'accept') after = after.replace('fast', 'quick')
   *   const segments = wordDiff(before, after).map((s, i) =>
   *     s.kind === 'equal' ? s : { ...s, id: `c${i}` }
   *   )
   *   api.surfaces.setView('my-plugin:compare', { kind: 'diff', segments })
   * })
   * ```
   */
  onDiffAction(id: string, handler: (action: DiffAction, changeId: string) => unknown): Disposable
  /**
   * Opens the surface's panel with the surface selected and focus in it: on its input field
   * when the view has one, else on the highlighted row (Story 2.10). For a palette command
   * like "Search in Project". Already showing, it only takes focus.
   *
   * @example
   * ```ts
   * api.commands.handle('my-plugin:open-panel', () => api.surfaces.show('my-plugin:list', { focus: 'mara' }))
   * ```
   *
   * `options.focus` is a row ID: the panel opens with that row highlighted and scrolled into
   * view (a tree expands its ancestors). An unknown ID changes nothing. On a `read` view it is a
   * section ID: the view opens with that section scrolled to the top (0.85.0).
   */
  show(id: string, options?: { focus?: string }): void
  /**
   * Closes the surface if it is showing, and focus returns to the caret: a modal surface after
   * its job is done (Story 9.22), or a side panel that isn't pinned. Not showing, it does
   * nothing. A side the writer has pinned stays open, since only they unpin it, but focus still
   * returns to the caret, as Esc does on a pinned panel (Story 17.5).
   *
   * @example
   * ```ts
   * api.surfaces.onOpen('my-plugin:browser', () => api.surfaces.close('my-plugin:browser'))
   * ```
   */
  close(id: string): void
  /**
   * An `AbortSignal` that aborts when the surface stops showing: the writer closes it, another
   * surface takes its place, or the plugin calls `close`. Call it while the surface shows, and
   * pass the signal to `api.providers.complete`/`stream` so a slow reply is cancelled (the call
   * rejects with `canceled`) instead of reopening a window the writer closed. A surface that is
   * not showing when asked returns a signal that is already aborted. Each call gives a fresh
   * signal for the current showing. Added in 0.80.0.
   *
   * @example
   * ```ts
   * api.surfaces.onFormSubmit('my-plugin:ask', async () => {
   *   const signal = api.surfaces.closeSignal('my-plugin:ask')
   *   const reply = await api.providers.complete({ role: 'writing', messages: [] }, signal)
   *   api.surfaces.setView('my-plugin:ask', { kind: 'form', fields: [], note: reply })
   * })
   * ```
   */
  closeSignal(id: string): AbortSignal
}

/**
 * A palette provider contribution (FR-9, UX-DR15, AD-5): items listed when the writer deletes
 * the `>` (files mode). `id` is `<pluginId>:<name>`; `title` names it.
 */
export interface PaletteProviderContribution {
  id: string
  title: string
  /** True when this feature needs an AI model; hidden while AI features are off. */
  usesAI?: boolean
}

/**
 * One item a palette provider lists. The kernel matches the query's words against `label` and
 * `detail` together, lists recent picks first, and draws `detail` beside the label in quieter
 * text (a file's folder).
 */
export interface PaletteItem {
  id: string
  label: string
  detail?: string
}

/**
 * A plugin's palette providers (FR-9, UX-DR15). Every ID must be declared in this plugin's
 * `contributes.paletteProviders`; others throw `plugin/undeclared-contribution`. The kernel
 * draws, filters, and ranks the items; the plugin never learns the query or whether the palette
 * is open. The palette entering files mode activates the provider's plugin first.
 */
export interface PaletteApi {
  /**
   * Replaces the provider's items. Malformed items throw `plugin/bad-items`.
   * @example
   * ```ts
   * api.palette.setItems('my-plugin:notes', [
   *   { id: 'inbox', label: 'Inbox' },
   *   { id: 'ideas', label: 'Ideas', detail: '12 notes' }
   * ])
   * ```
   */
  setItems(id: string, items: PaletteItem[]): void
  /**
   * Called with the item's ID when the writer picks it; the palette has already closed.
   * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
   *
   * @example
   * ```ts
   * api.palette.onRun('my-plugin:notes', (itemId) => {
   *   void api.workspace.open(`${itemId}.md`)
   * })
   * ```
   */
  onRun(id: string, handler: (itemId: string) => unknown): Disposable
  /**
   * Called when the kernel wants fresh items, e.g. before listing them again. Nothing about
   * when or why: hand over new items with `setItems` if the data changed. The first activation
   * doesn't call it; `onload` hands over the first items.
   *
   * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
   *
   * @example
   * ```ts
   * api.palette.onRefresh('my-plugin:notes', async () => {
   *   api.palette.setItems('my-plugin:notes', await loadNotes())
   * })
   * ```
   */
  onRefresh(id: string, handler: () => unknown): Disposable
}

/**
 * Contribution metadata, keyed by kind. `commands`, `editingModes`, `settings`, and `surfaces`
 * have handler APIs (tools too, Story 4.1); other kinds are indexed as metadata now so later stories add
 * handlers without changing the manifest format.
 */
/**
 * A key a plugin suggests for one of its commands, tools, or surfaces (FR-27, AD-5). It binds
 * nothing: the writer accepts it in Settings, and only then does it go in `keybindings.json`.
 */
export interface KeybindingSuggestion {
  /** The ID of a command, tool, or surface this plugin declares. */
  command: string
  /** An accelerator such as `CmdOrCtrl+Shift+K`. */
  key: string
}

/** The kinds of value a project type's frontmatter field can hold. */
export const FRONTMATTER_FIELD_TYPES = [
  'text',
  'number',
  'boolean',
  'date',
  'list',
  'choice'
] as const
export type FrontmatterFieldType = (typeof FRONTMATTER_FIELD_TYPES)[number]

/** One frontmatter field a project type describes. Advisory only: nothing enforces it (AD-13). */
export interface FrontmatterField {
  /** The frontmatter key, e.g. `pov`. */
  key: string
  type: FrontmatterFieldType
  /** Shown in advice; defaults to the key. */
  label?: string
  /** A document without it is advised, never blocked. */
  required?: boolean
  /** For `choice` (required there): the values the field offers. Epic 20. */
  options?: string[]
  /**
   * The value a document made from one of the type's templates starts with. Only a template
   * writes it: Properties and opening a file never do. Epic 20.
   */
  default?: FrontmatterValue
  /**
   * Values the Properties form offers as the writer types, set by a plugin with
   * `api.workspace.setFieldSuggestions`. Set only by the host on `projectType()`; a declaration
   * never carries it. Any value is still accepted. Added in 0.68.0.
   */
  suggestions?: string[]
}

/** A value a frontmatter field or a template's frontmatter can hold. */
export type FrontmatterValue = string | number | boolean | string[]

/**
 * A document a project type can make (Epic 20). `pattern` is the file name, ending in `.md`, with
 * `{{date:FORMAT}}` (tokens `YYYY`, `MM`, `DD`, `HH`, `mm`; anything else is literal) and
 * `{{title}}`, and `{{slug}}` (the title in lowercase, accents folded, other runs of characters as a
 * single hyphen, at most 80 characters: `Café Notes!` is `cafe-notes`; added in 0.68.0). The same
 * variables work in `body` and in the frontmatter values.
 */
export interface DocumentTemplate {
  /** Unique within the type; a child type's template of the same ID replaces its parent's. */
  id: string
  name: string
  pattern: string
  /** A project-relative folder; created if missing. Default: the project root. */
  folder?: string
  frontmatter?: Record<string, FrontmatterValue>
  /** The text after the frontmatter. */
  body?: string
}

/** Rules for a type to suggest itself for an untyped folder (Epic 20). Either part matching is a match. */
export interface ProjectTypeDetect {
  /** Project-relative paths; any one present matches. */
  exists?: string[]
  /**
   * File names at the top of the project. `pattern` is `{{date:FORMAT}}` or a glob using only
   * `*`; `share` (default 0.6) of the markdown files must match, and at least 3 must exist.
   */
  names?: { pattern: string; share?: number }
}

/** Whether the project chat is one chat for the project or one for each document (Epic 123.4). */
export type ProjectTypeChatScope = 'project' | 'document'

/**
 * A kind of project a plugin offers (FR-36, AD-13). The ID is `<pluginId>/<typeId>`. A project has
 * exactly one type; the schema covers frontmatter fields and default settings only, and only
 * advises. `extends` names another type (of this or any plugin): the child inherits its
 * frontmatter fields and default settings, and satisfies a `requiredProjectType` of the parent.
 */
export interface ProjectTypeContribution {
  id: string
  name: string
  description?: string
  extends?: string
  /**
   * The short name of this kind of project's menu in the menu bar, such as `Blog` or `Clients`
   * (1 to 24 characters). Without it the nearest parent's is used, then `name`. Added in 0.111.0.
   *
   * @example
   * // manifest.json, in a project type: { "id": "notes/daily", "name": "Daily notes", "menuName": "Notes" }
   * const type: Pick<ProjectTypeContribution, 'id' | 'name' | 'menuName'> = { id: 'notes/daily', name: 'Daily notes', menuName: 'Notes' }
   */
  menuName?: string
  /**
   * True for a type that exists only for other types to `extend` (Epic 41): the type picker
   * never offers it and folder detection never assigns it. A project already set to it keeps
   * working. Leave it off for a type a writer might really choose.
   */
  base?: boolean
  frontmatter?: FrontmatterField[]
  /** Default values for declared settings, by setting ID, while a project has this type. */
  settings?: Record<string, SettingValue>
  /**
   * The surface ID of the panel that is this type's home (Epic 20): when a project of the type
   * opens, the left sidebar shows it in place of Files (Files stays one click away in the
   * switcher). Any plugin's surface, as long as it is a project panel (`scope: "project"`) or sits
   * on the left; anything else is ignored. A child type inherits it unless it names its own. The
   * writer can set a project's home back to Files in Settings.
   */
  homePanel?: string
  /** Documents this type can make from New Document (Epic 20). */
  templates?: DocumentTemplate[]
  /**
   * Project-relative folders the type expects (at most 20, no `..`). When the type is assigned,
   * the writer is asked once whether to create the missing ones; nothing else checks them.
   */
  folders?: string[]
  /** How the type recognizes a folder it fits. */
  detect?: ProjectTypeDetect
  /**
   * How Files cards are filled for this type, and which folders show as cards (Story 29.4). A
   * child type inherits this and overrides it per key. The writer can swap any slot.
   */
  cards?: ProjectTypeCards
  /**
   * Lets a saved chat become one of this type's documents (the diary type: today's entry). Save
   * then offers "Save as today's entry" first, filled through `template`. A child type inherits
   * it. Added in 0.59.0.
   *
   * @example
   * // manifest.json, in a project type: { "id": "notes/daily", "name": "Daily", "templates": [{ "id": "chat", "name": "Chat", "pattern": "{{date:YYYY-MM-DD}}.md", "body": "# {{date:LL}}\n\n## Chat\n\n" }], "chatTranscripts": { "template": "chat" } }
   * const transcripts: ProjectTypeChatTranscripts = { template: 'chat' }
   */
  chatTranscripts?: ProjectTypeChatTranscripts
  /**
   * Whether the project chat is one for the whole project (`'project'`, the default) or one for
   * each document (`'document'`, a blog: the chat comes back with its post). A project's own
   * Chat setting overrides it, and the Chats list shows every chat either way. A child type
   * inherits it. Added in 0.104.0.
   *
   * @example
   * // manifest.json, in a project type: { "id": "notes/blog", "name": "Blog", "chatScope": "document" }
   * const scope: ProjectTypeChatScope = 'document'
   */
  chatScope?: ProjectTypeChatScope
  /**
   * Files this type keeps from every model (Story 49.1): a document whose front matter has one of
   * these key and value pairs (the value is a string or a list that contains it, ignoring case) is
   * never read by the project chat, never found by its search, and never changed by its proposals;
   * the chat names the key instead. The selection box is unchanged: it sends only what the writer
   * selects. A child type adds to its parent's rules. Added in 0.66.0.
   *
   * @example
   * // manifest.json, in a project type: { "id": "fiction/novel", "name": "Novel", "keepFromModels": [{ "key": "context", "values": ["never"] }] }
   * const rules: ProjectTypeKeepRule[] = [{ key: 'context', values: ['never'] }]
   */
  keepFromModels?: ProjectTypeKeepRule[]
}

/** One front matter pair that keeps a file from models (Story 49.1). Added in 0.66.0. */
export interface ProjectTypeKeepRule {
  /**
   * The front matter key, such as `context`.
   *
   * @example
   * const key: string = 'context'
   */
  key: string
  /**
   * The values that keep the file out, matched ignoring case.
   *
   * @example
   * const values: string[] = ['never']
   */
  values: string[]
}

/** How a project type takes a saved chat as one of its documents (Epic 33). Added in 0.59.0. */
export interface ProjectTypeChatTranscripts {
  /**
   * The ID of one of the type's own `templates`. Its pattern names the file (the date is today's)
   * and its body is written first; the conversation follows it. If the file exists, the
   * conversation is added at the end. Added in 0.59.0.
   *
   * @example
   * const template: string = 'chat'
   */
  template: string
}

/**
 * What fills each slot of a card in the Files panel (Story 29.4): the name of a front matter
 * field, or `@words` (the document's word count) or `@modified` (its last-modified date, a short
 * date in the writer's locale) in `tags`. At most three tags show.
 */
export interface CardSlots {
  title?: string
  synopsis?: string
  image?: string
  label?: string
  tags?: string[]
}

/** How a project type wants Files cards filled (Story 29.4). */
export interface ProjectTypeCards {
  /** Which field fills each slot; a slot left out keeps the default (`title`, `description`, `image`, `status`, `tags`). */
  slots?: CardSlots
  /** Project-relative folders that start in Cards mode, until the writer switches them. */
  folders?: string[]
  /** Label text (as written in the front matter) to label color number, 1 to 6. */
  labelColors?: Record<string, 1 | 2 | 3 | 4 | 5 | 6>
}

/** A project type with everything it inherits applied, as the open project has it (FR-37). */
export interface ResolvedProjectType {
  id: string
  name: string
  /** This type's ID first, then each parent it extends, nearest first. */
  chain: string[]
  /** The parent's fields first, a child's field replacing a parent's of the same key. */
  frontmatter: FrontmatterField[]
  /** The parent's defaults, overridden by the child's. */
  settings: Record<string, SettingValue>
  /**
   * The home panel's surface ID, from the nearest type in the chain that names one, else null.
   * The host always sets it; it is optional only so a test double need not.
   */
  homePanel?: string | null
  /** The parent's templates, a child's of the same ID replacing them. Set by the host. */
  templates?: DocumentTemplate[]
  /** Expected folders, the parent's merged with the child's. Set by the host. */
  folders?: string[]
  /** The nearest detect rule in the chain (a child's replaces its parent's), else null. */
  detect?: ProjectTypeDetect | null
  /** The card slots, folders, and label colors, merged per key down the chain. Set by the host. */
  cards?: ProjectTypeCards
  /**
   * How a saved chat becomes a document of this type, from the nearest type in the chain that
   * declares it, else null. Set by the host. Added in 0.59.0.
   *
   * @example
   * const takesChats = api.workspace.projectType()?.chatTranscripts != null
   */
  chatTranscripts?: ProjectTypeChatTranscripts | null
  /**
   * The chat scope of the nearest type in the chain that declares one, else `'project'`. Set by
   * the host. Added in 0.104.0.
   *
   * @example
   * const perDocument = api.workspace.projectType()?.chatScope === 'document'
   */
  chatScope?: ProjectTypeChatScope
  /**
   * The keep-from-models rules of the whole chain, merged. Set by the host. Added in 0.66.0.
   *
   * @example
   * const kept = (api.workspace.projectType()?.keepFromModels ?? []).length > 0
   */
  keepFromModels?: ProjectTypeKeepRule[]
}

/** One way a document's frontmatter differs from a project type's schema. Advice, never a rule. */
export interface FrontmatterAdvice {
  key: string
  problem: 'missing' | 'wrong-type'
  /** A plain sentence, e.g. `Point of view is missing.` */
  message: string
}

const FRONTMATTER_TYPE_NAMES: Record<FrontmatterFieldType, string> = {
  text: 'text',
  number: 'a number',
  boolean: 'true or false',
  date: 'a date like 2026-10-16',
  list: 'a list',
  choice: 'one of the choices'
}

function fitsFieldType(
  type: FrontmatterFieldType,
  value: string,
  hasList: boolean,
  options?: readonly string[]
): boolean {
  const v = value.trim().replace(/^(['"])(.*)\1$/, '$2')
  switch (type) {
    case 'text':
      return v !== ''
    case 'number':
      return /^-?\d+(?:\.\d+)?$/.test(v)
    case 'boolean':
      return /^(?:true|false)$/i.test(v)
    case 'date':
      return /^\d{4}-\d{2}-\d{2}(?:[T ].*)?$/.test(v)
    case 'list':
      return hasList || /^\[.*\]$/.test(v)
    case 'choice':
      return options === undefined || options.includes(v)
  }
}

/**
 * Compares a document's frontmatter text (what sits between the `---` lines, or null for none)
 * to a project type's fields (FR-37, AD-13). It only advises: it returns sentences and never
 * throws, blocks a save, or changes a document. A required field that is absent, or a field
 * present with the wrong kind of value, is reported; an optional absent field is not. It reads
 * plain `key: value` lines and `- item` lists, which is what a type's fields describe.
 *
 * @example
 * ```ts
 * const advice = adviseFrontmatter('chapter: three', [
 *   { key: 'pov', type: 'text', required: true },
 *   { key: 'chapter', type: 'number' }
 * ])
 * console.log(advice.map((a) => a.message))
 * ```
 */
export function adviseFrontmatter(
  frontmatter: string | null,
  fields: readonly FrontmatterField[]
): FrontmatterAdvice[] {
  const present = new Map<string, { value: string; list: boolean }>()
  let last: string | null = null
  for (const line of (frontmatter ?? '').replace(/\r\n?/g, '\n').split('\n')) {
    const entry = /^([A-Za-z0-9_-]+)\s*:\s*(.*)$/.exec(line)
    if (entry !== null) {
      last = entry[1]
      present.set(last, { value: entry[2], list: false })
    } else if (last !== null && /^\s*-\s+\S/.test(line)) {
      present.set(last, { value: present.get(last)?.value ?? '', list: true })
    }
  }
  const out: FrontmatterAdvice[] = []
  for (const field of fields) {
    const label = field.label ?? field.key
    const found = present.get(field.key)
    if (found === undefined || (found.value.trim() === '' && !found.list)) {
      if (field.required === true) {
        out.push({ key: field.key, problem: 'missing', message: `${label} is missing.` })
      }
      continue
    }
    if (!fitsFieldType(field.type, found.value, found.list, field.options)) {
      out.push({
        key: field.key,
        problem: 'wrong-type',
        message:
          field.type === 'choice' && field.options !== undefined
            ? `${label} is not one of ${field.options.join(', ')}.`
            : `${label} should be ${FRONTMATTER_TYPE_NAMES[field.type]}.`
      })
    }
  }
  return out
}

/**
 * The color tokens a theme may set: DESIGN.md's 18 color tokens and the 11 syntax colors (Story
 * 9.5), named as in the `--vn-*` catalog without the prefix (`page` is `--vn-page`). A theme never
 * sets typography or layout (FR-45).
 */
export const COLOR_TOKENS = [
  'page',
  'text',
  'text-muted',
  'text-subtle',
  'text-faint',
  'text-placeholder',
  'text-plugin-label',
  'accent',
  'accent-hover',
  'accent-tint',
  'surface-overlay',
  'surface-panel',
  'surface-control',
  'surface-code',
  'rule',
  'divider',
  'shadow-ink',
  'shadow-ink-deep',
  'syntax-keyword',
  'syntax-string',
  'syntax-comment',
  'syntax-number',
  'syntax-function',
  'syntax-type',
  'syntax-variable',
  'syntax-operator',
  'syntax-punctuation',
  'syntax-tag',
  'syntax-attribute'
] as const
export type ColorToken = (typeof COLOR_TOKENS)[number]

/**
 * One mode of a theme: the tokens it changes, each a CSS color (`#RRGGBB` or `rgba(...)`). A theme
 * may also set a plugin's own token by its variable name, `--vnp-<pluginId>-<token>` (Story 8.4).
 */
export type ThemeColors = Partial<Record<ColorToken, string>> & {
  [pluginToken: `--vnp-${string}`]: string
}

/**
 * A color token a plugin adds (FR-57). `id` is lowercase-hyphen; the variable is
 * `--vnp-<pluginId>-<id>`. `light` and `dark` are its defaults: in dark mode, a theme that doesn't
 * mention the token gets `dark`, and a theme that sets it overrides these. Use it in a raw-DOM view
 * (`var(--vnp-my-plugin-bar)`); the plugin never handles a theme switch.
 */
export interface PluginColorContribution {
  id: string
  light: string
  dark: string
}

/**
 * A theme a plugin offers (FR-45, AD-5): a light and dark pair of color values. The ID is
 * `<pluginId>:<name>`. A token a mode leaves out keeps Veneer's own value for that mode, so a
 * theme can change just the accent. Typography and layout are page settings and never part of a
 * theme. The writer picks a theme and a mode in Settings; lists, settings, and results restyle
 * with no plugin code involved.
 *
 * With `scope: 'code'` it is a code theme (Story 9.5, AD-19): it may set only the `syntax-*`
 * tokens and `surface-code`, is chosen in the Code theme setting rather than the Theme menu, and
 * lays over whichever theme is showing.
 */
export interface ThemeContribution {
  id: string
  name: string
  scope?: 'code'
  /**
   * The page fonts this theme brings (Epic 19, 0.48.0): body text, headings, and code. The face
   * the writer chose in page settings still wins. Ignored on a code-scope theme. Interface
   * controls are never restyled.
   */
  fonts?: { body?: ThemeFont; heading?: ThemeFont; code?: ThemeFont }
  /**
   * The ID of a `scope: 'code'` theme in the same package that goes with this page theme (Epic
   * 19, 0.48.0). Used while the Code theme setting is on "Match page theme".
   */
  codeTheme?: string
  light: ThemeColors
  dark: ThemeColors
}

/**
 * A font a theme names (Epic 19, 0.48.0). `family` is the CSS family name; `files` are font files
 * inside the package (`.woff2`, `.woff`, `.ttf`, or `.otf`) the kernel loads under a name private
 * to the theme.
 *
 * @example
 * const font: ThemeFont = {
 *   family: 'Literata',
 *   files: [{ path: 'fonts/literata.woff2', weight: 400, style: 'normal' }]
 * }
 */
export interface ThemeFont {
  family: string
  files?: { path: string; weight?: number | string; style?: 'normal' | 'italic' }[]
}

export type PluginContributions = {
  commands?: CommandContribution[]
  /** Selection-box tools (FR-23, AD-10). */
  tools?: ToolContribution[]
  /** Settings the kernel draws in its settings surface (FR-44, AD-4). */
  settings?: SettingContribution[]
  /** Side-panel surfaces the kernel draws (FR-7, AD-4). */
  surfaces?: SurfaceContribution[]
  /** Top-bar buttons offered to the writer, hidden until turned on (FR-53). */
  topBarButtons?: TopBarButtonContribution[]
  /** Right-click items added to another plugin's surface, e.g. the Files panel (Story 17.1). */
  rowActions?: ContributedRowAction[]
  /** Color tokens the plugin adds, as `--vnp-<pluginId>-<id>`, each with a light and dark default (FR-57). */
  colors?: PluginColorContribution[]
  /** Color themes the plugin offers, a light and dark pair each (FR-45). */
  themes?: ThemeContribution[]
  /** Kinds of project the plugin offers, one assigned per project (FR-36, AD-13). */
  projectTypes?: ProjectTypeContribution[]
  /** Keys the plugin suggests; none is bound until the writer accepts it (FR-27, AD-5). */
  keybindings?: KeybindingSuggestion[]
  /** Palette providers listed in the palette's files mode (FR-9, UX-DR15). */
  paletteProviders?: PaletteProviderContribution[]
  /**
   * Editing modes (FR-12, AD-7). The first mode declared by the plugin that declares
   * `editorHost` is the default every launch starts in.
   */
  editingModes?: EditingModeContribution[]
  /** Fenced-block renderers (Story 9.4, AD-19). */
  blockRenderers?: BlockRendererContribution[]
  /**
   * A widget: one small card in the Widgets panel (Epic 90). A widget package declares exactly
   * one entry here and nothing else (no commands, surfaces, tools, settings, row actions, syntax,
   * or project types). Added in 0.88.0.
   */
  widgets?: WidgetContribution[]
  /**
   * Summaries of a whole project, for the Projects list and dashboard (Epic 94): a plugin
   * declares which project types it can summarize and answers with `api.projects.registerSummary`.
   * Added in 0.91.0.
   */
  projectSummaries?: ProjectSummaryContribution[]
  /** Markup the editor draws for the plugin: patterns, their look, and rendered views (Story 22.4). */
  syntax?: SyntaxContribution[]
  /** Tools the model may call on a typed ask, after the writer's say-so (Story 27.2). */
  modelTools?: ModelToolContribution[]
  /** Short sound files bundled in the plugin's folder, for `api.sound` (Story 28.2). */
  sounds?: SoundContribution[]
  /** Font files bundled in the plugin's folder, for `api.workspace.setPageLook` (Story 28.3). */
  fonts?: PluginFontContribution[]
  /** The plugin may register the editor host (`api.editor.registerHost`, AD-18). */
  editorHost?: boolean
  /** The plugin chooses where pasted images are saved (`api.vault.onImageDestination`, Story 17.2). */
  imageDestination?: boolean
  /** One Help chapter, a markdown file in the plugin's folder (Story 31.1). */
  help?: HelpContribution
  /** Story context for the selection box in one project type (Epic 46.3). */
  promptContext?: PromptContextContribution
  /** Marks the plugin puts on the selection box's rewrite options, such as typical AI phrasing (Story 60.3). */
  rewriteMarks?: RewriteMarksContribution
  /** A block of text the plugin adds to selection-box and chat calls, and the files it may read (0.84.0). */
  contextProviders?: ContextProviderContribution[]
  /** One-line tips about small things a new writer would miss, for Show Me, Help, and the palette (0.99.0). */
  tips?: TipContribution[]
  /** Keys the plugin can use in a request but never read (Story 44.1, AD-11). */
  secrets?: SecretContribution[]
  /** Services the writer can sign in to through the browser; main keeps the tokens (0.78.0, AD-11). */
  oauth?: OAuthContribution[]
  /** Websites the plugin may open in a window of its own with `api.web.open` (0.82.0, AD-6). */
  webSites?: WebSiteContribution[]
} & Record<string, unknown>

/**
 * The manifest's `speech` line (Epic 50, 66): what the plugin does with the speech engines.
 * `reason` is one sentence (1 to 120 characters) the plugin's details page shows. `listens` (the
 * default) turns the writer's voice into text through `api.speech.listen` and shows "Uses the
 * microphone". `reads: true` (0.79.0) reads the document aloud through `api.speech.read`, and the
 * page shows "Reads your writing aloud"; a plugin that only reads sets nothing else, because
 * `listens` is then false unless it is stated. Either one makes the Speech page in Settings show
 * while the plugin is on. Added in 0.67.0; `reads` and `listens` in 0.79.0.
 *
 * @example
 * ```ts
 * const reader: PluginSpeechDeclaration = { reason: 'To read your draft aloud.', reads: true }
 * ```
 */
export interface PluginSpeechDeclaration {
  /** One line, 1 to 120 characters. */
  reason: string
  /** The plugin reads the document aloud with `api.speech.read` (0.79.0). */
  reads?: boolean
  /** The plugin listens with `api.speech.listen`; true unless `reads` is set and this is not (0.79.0). */
  listens?: boolean
}

/** `manifest.json` (AD-5). */
export interface PluginManifest {
  /** Lowercase-hyphen, e.g. `word-count`. */
  id: string
  /** Display name, used in notices ("<name> failed to load: ..."). */
  name: string
  version: string
  /** The API versions this plugin accepts: `^x.y.z` or an exact `x.y.z`. */
  apiVersion: string
  /**
   * Entry module path, relative to the plugin folder. Bundled plugins must use `index.ts`: the
   * composition root (`src/renderer/plugins.ts`) globs only that file. Optional only for a
   * package that contributes nothing but `themes` and `colors` (Epic 19, 0.48.0): such a package
   * has no code and nothing runs.
   */
  main?: string
  contributes: PluginContributions
  /**
   * A project type (`<pluginId>/<typeId>`) the open project must have, or have a type that
   * `extends` it, for the plugin to be active (FR-38, AD-13). Elsewhere it stays inactive and
   * Settings says which type it needs. A loose file has no type, so such a plugin is inactive
   * there; a plugin without this field works everywhere. A list of 1 to 8 IDs means any one of
   * them: the plugin is active when the open project is, or extends, any of the listed types
   * (Added in 0.70.0).
   */
  requiredProjectType?: string | string[]
  /**
   * Set to `true` on a plugin with `requiredProjectType` to say its commands and tools carry
   * their own marks: once the plugin is on, each command and tool that names no `projectType`
   * shows in every project (it works on any prose), and each that names one shows only there.
   * The plugin's panels and settings page still follow `requiredProjectType`; its project types are always offered, and its other registrations (editing modes, syntax, widgets) are live in every project, so register those only where they make sense. A manifest with `featuresMarked` and no `requiredProjectType` is refused. A host older than 0.96.0 ignores the flag and a tool's mark.
   * Without it, every feature inherits `requiredProjectType` as before. Added in 0.96.0.
   *
   * @example
   * // manifest.json: { "id": "verse", "requiredProjectType": "verse/poetry", "featuresMarked": true }
   * const featuresMarked: boolean = true
   */
  featuresMarked?: boolean
  /**
   * The name of a folder under `.veneer/` this plugin owns in the open project, such as `"notes"`
   * for `.veneer/notes/`. It opens `api.projectFolder`: JSON files at relative paths that may hold
   * `/`. A lowercase-hyphen name up to 32 characters; names Veneer keeps itself (`data`,
   * `reports`, `skills`, `widgets`, `cache`, and others) are refused. Added in 0.103.0.
   *
   * @example
   * // manifest.json: { "id": "notes", "projectFolder": "notes" }
   * const projectFolder: string = 'notes'
   */
  projectFolder?: string
  /**
   * One line (at most 160 characters) saying what the plugin or theme does; Settings > Plugins
   * and Browse show it under the name. Added in 0.58.0.
   *
   * @example
   * // manifest.json: { "id": "notes", "name": "Notes", "description": "Daily notes with a calendar." }
   * const description: string = 'Daily notes with a calendar.'
   */
  description?: string
  /** Events that activate the plugin before first use of a contribution. */
  activationEvents?: EventName[]
  /** Declared capabilities. Recorded, not enforced, until Epic 6. */
  needs?: string[]
  /**
   * How much the plugin depends on an AI model. `none` has no AI contribution; `optional` has
   * some, which are hidden while AI features are off; `required` is useless without AI and does
   * not load while it is off. When absent it is derived: `optional` if any contribution sets
   * `usesAI`, a tool sets `needsProvider`, or the plugin bundles skills, otherwise `none`.
   */
  ai?: PluginAiLevel
  /**
   * Declares that the plugin listens to the writer through `api.speech`. `reason` is one sentence
   * (1 to 120 characters) the plugin's details page shows beside "Uses the microphone". Without
   * it, `api.speech.listen` rejects `plugin/undeclared-contribution`. Since 0.79.0 a plugin that
   * reads the document aloud declares `reads: true` (see `PluginSpeechDeclaration`); either form
   * makes the Speech page in Settings show while the plugin is on. Added in 0.67.0.
   *
   * @example
   * // manifest.json: { "id": "speak", "speech": { "reason": "To turn what you say into text." } }
   * const speech: PluginManifest['speech'] = { reason: 'To turn what you say into text.' }
   */
  speech?: PluginSpeechDeclaration
  /**
   * Declares the programs the plugin runs through `api.programs` (up to 8). `name` is a bare
   * program name (no path), `reason` one sentence (1 to 120 characters) the details page shows as
   * "Runs <name> on this Mac: <reason>". A program not listed here rejects
   * `plugin/undeclared-contribution`. Added in 0.68.0.
   *
   * @example
   * // manifest.json: { "id": "git", "programs": [{ "name": "git", "reason": "To commit this project." }] }
   * const programs: PluginManifest['programs'] = [{ name: 'git', reason: 'To commit this project.' }]
   */
  programs?: ProgramDeclaration[]
  /**
   * Declares file types the plugin makes into documents (up to 4). A file with a declared
   * `extension` opens like a markdown file: plain text, saved by the same atomic write (line
   * endings, BOM, and encoding kept), changed only through editor transactions while open,
   * searched, and counted. Front matter and live preview do not apply to it. With the plugin
   * switched off the file still opens, as plain text. `extension` is lowercase letters and digits
   * (never `md`, `markdown`, an image, or a code or data type); `name` is a short label. Pair it
   * with an editing mode that lists the extension in `extensions`. Added in 0.69.0. With
   * `markdown: true` (0.72.0) the type opens as a markdown document instead: live preview, front
   * matter, links, and the selection box all work, and the plugin's syntax contributions apply;
   * with the plugin switched off it opens as plain text.
   *
   * @example
   * // manifest.json: { "id": "script", "documentTypes": [{ "extension": "fountain", "name": "Screenplay" }] }
   * const documentTypes: PluginManifest['documentTypes'] = [{ extension: 'fountain', name: 'Screenplay' }]
   */
  documentTypes?: DocumentTypeDeclaration[]
  /**
   * File kinds the plugin works with (up to 16 lowercase extensions, no dot): the Files panel
   * lists files of these kinds while the plugin is switched on. `md`, `markdown`, and the image
   * extensions are refused (always listed); data and document kinds such as `docx`, `csv`, `json`,
   * `pdf`, and `epub` are allowed. A `documentTypes` extension counts without being repeated.
   * Added in 0.76.0.
   *
   * @example
   * // manifest.json: { "id": "docx-revisions", "fileKinds": ["docx"] }
   * const fileKinds: PluginManifest['fileKinds'] = ['docx']
   */
  fileKinds?: string[]
}

/** One file type a plugin declares in its manifest (see `PluginManifest.documentTypes`). Added in 0.69.0. */
export interface DocumentTypeDeclaration {
  /** Lowercase letters and digits, 1 to 16, no dot; never `md`, `markdown`, an image, or code. */
  extension: string
  /** A short label for the type (up to 40 characters), such as `Screenplay`. */
  name: string
  /**
   * True to open the type as a markdown document (live preview, front matter, links, selection
   * box) while the declaring plugin is on; it opens as plain text while the plugin is off.
   * Added in 0.72.0.
   *
   * @example
   * const mdx: DocumentTypeDeclaration = { extension: 'mdx', name: 'MDX page', markdown: true }
   */
  markdown?: boolean
}

/** One program a plugin declares in its manifest (see `PluginManifest.programs`). Added in 0.68.0. */
export interface ProgramDeclaration {
  /** A bare program name: lowercase letters, digits, `.`, `_`, `-`; no path. */
  name: string
  /** One sentence (1 to 120 characters) saying why the plugin runs it. */
  reason: string
}

/** How much a plugin depends on an AI model (see `PluginManifest.ai`). */
export type PluginAiLevel = 'none' | 'optional' | 'required'

export type CommandHandler = (...args: unknown[]) => unknown

/** What a selection is, for a tool's `appliesTo` (FR-23). `any` applies to every kind. */
export const TOOL_APPLIES_TO = ['word', 'phrase', 'sentence', 'paragraph', 'any'] as const
export type ToolAppliesTo = (typeof TOOL_APPLIES_TO)[number]
/** A selection's kind: `ToolAppliesTo` without `any`. */
export type SelectionKind = Exclude<ToolAppliesTo, 'any'>

/** What a tool asks the kernel to assemble for it (FR-23, AD-10). */
export const TOOL_CONTEXTS = [
  'selection',
  'paragraph',
  'section',
  'title',
  'frontmatter',
  'document'
] as const
export type ToolContext = (typeof TOOL_CONTEXTS)[number]

/**
 * A selection-box tool (FR-23, AD-5, AD-10). `id` is `<pluginId>:<name>`. Everything here comes
 * from the manifest; a handler attaches by ID with `api.tools.handle`.
 */
export interface ToolContribution {
  id: string
  name: string
  description: string
  /** Extra words the palette and the `/` list match as if they were in the name (Story 18.4). */
  keywords?: string[]
  /** The selection kinds it works on; never empty. */
  appliesTo: ToolAppliesTo[]
  /** Offered when nothing is selected (Cmd+J at the caret). Default false. */
  worksWithoutSelection: boolean
  /** Needs a configured model provider. Default false. */
  needsProvider: boolean
  /** The context the kernel assembles for the handler; never empty. Default `['selection']`. */
  context: ToolContext[]
  /** Never changes the text by itself; results are for reading. Default false. */
  readOnly: boolean
  /**
   * The tool works without a model, but its handler may ask `api.providers` for more when the
   * writer picks the Result's `more` row. Unlike `needsProvider`, the tool stays available while
   * AI features are off (the handler's model call is refused then, and the kernel only draws
   * the `more` row when they are on). Default false.
   */
  canAskModel?: boolean
  /**
   * Whether the kernel adds the project's rules files (AGENTS.md and CLAUDE.md, nearest folder
   * first, for the writer's folders they said yes to) as a system message to every model call this
   * tool's handler makes through `api.providers`. Default true; set `false` for a tool whose calls
   * rules make no sense in (for example a pure grammar check). The handler never sees the rules
   * text; the kernel adds it on the way out. Added in 0.80.0.
   */
  projectRules?: boolean
  /**
   * Whether the kernel adds the blocks plugins provide through `contributes.contextProviders` (a
   * voice, say) to every model call this tool's handler makes. Default true; set `false` for a
   * tool whose model call returns no prose for the document (a check, a report). Added in 0.84.0.
   */
  pluginContext?: boolean
  /**
   * List this tool (in the `/` list, the palette, and the selection box) only while the open
   * project's type, or a type it extends, is one of these: a project type ID such as
   * `jekyll/blog`, or a list of 1 to 8. Without it the tool shows wherever its plugin is on. Same
   * meaning as `CommandContribution.projectType`. Added in 0.96.0.
   *
   * @example
   * // manifest.json: { "id": "notes:rhyme", "name": "Rhymes", "projectType": ["verse/poetry", "verse/lyrics"] }
   * const tool: Pick<ToolContribution, 'id' | 'projectType'> = { id: 'notes:rhyme', projectType: ['verse/poetry', 'verse/lyrics'] }
   */
  projectType?: string | string[]
}

/** What a tool handler receives; the fields it declared in `context` are present. */
export interface ToolInput {
  /** The selected text and its range, or null with nothing selected. */
  selection: { text: string; from: number; to: number } | null
  /**
   * True when the writer picked the `more` row of this tool's earlier `replace` Result: answer
   * with only the extra options (as one or more `groups`), not the first ones again.
   */
  more?: boolean
  paragraph?: string
  section?: string
  title?: string
  frontmatter?: string
  document?: string
}

/** One item of an `info` result; `insertable` marks it sensible to insert. */
export interface ToolInfoItem {
  text: string
  insertable?: boolean
}

/** A run of `replace` options under a quiet label, such as "bright: intelligent" (Story 25.2). */
export interface ResultGroup {
  /** A short label drawn above the group's rows. */
  label: string
  /** The group's options, closest first; never empty. */
  options: string[]
}

/** A last row under a `replace` Result that asks the tool for more when picked (Story 25.3). */
export interface ResultMore {
  /** The row's text, such as "More from AI". */
  label: string
}

/** A tool's answer (AD-10). Only the kernel applies it, and only when the writer picks. */
export type ToolResult =
  /**
   * Options to pick from; picking one replaces the selection as one undo step. `groups` splits
   * the same options under labels: when given, `options` must be every group's options in order
   * (that flat list is what the kernel numbers and applies). `more` adds a last row, drawn only
   * while AI features are on, that calls the handler again with `ToolInput.more` set and adds the
   * groups it returns to the card. For example:
   * `{ kind: 'replace', options: ['glad', 'sunny'], groups: [{ label: 'happy: pleased', options: ['glad'] }, { label: 'happy: bright', options: ['sunny'] }], more: { label: 'More from AI' } }`.
   */
  | { kind: 'replace'; options: string[]; groups?: ResultGroup[]; more?: ResultMore }
  | { kind: 'insert'; text: string }
  | { kind: 'info'; items: ToolInfoItem[] }
  /**
   * Opens a web page in the writer's browser and closes the selection box (Story 13.2). Only
   * `http:` and `https:` URLs open; any other is shown as a tool error. The document and undo
   * history are untouched. It is a Result, not a call, so a plugin can open a page only as the
   * answer to something the writer picked. For example:
   * `{ kind: 'open', url: 'https://example.com/search?q=word' }`.
   */
  | { kind: 'open'; url: string }

/**
 * Shows options that have arrived so far while the handler is still running (Story 5.6). Each
 * call replaces the earlier one; the returned Result is the final answer. The last row is shown
 * as partial, so give only options that are complete.
 */
export type ToolReport = (options: string[]) => void

export type ToolHandler = (
  input: ToolInput,
  signal: AbortSignal,
  report: ToolReport
) => ToolResult | Promise<ToolResult>

/**
 * Whether `value` is a well-formed `ToolResult`.
 * @internal
 */
export function isToolResult(value: unknown): value is ToolResult {
  if (typeof value !== 'object' || value === null) return false
  const r = value as Record<string, unknown>
  if (r.kind === 'replace') {
    const strings = (v: unknown): v is string[] =>
      Array.isArray(v) && v.length > 0 && v.every((o) => typeof o === 'string')
    if (!strings(r.options)) return false
    if (r.groups !== undefined) {
      const groups = r.groups as unknown
      if (!Array.isArray(groups)) return false
      for (const g of groups) {
        if (typeof g !== 'object' || g === null) return false
        const group = g as Record<string, unknown>
        if (typeof group.label !== 'string' || !strings(group.options)) return false
      }
    }
    if (r.more !== undefined) {
      const more = r.more as Record<string, unknown> | null
      if (typeof more !== 'object' || more === null || typeof more.label !== 'string') return false
    }
    return true
  }
  if (r.kind === 'insert') return typeof r.text === 'string'
  if (r.kind === 'open') return typeof r.url === 'string' && r.url.length <= 8192
  if (r.kind === 'info') {
    return (
      Array.isArray(r.items) &&
      r.items.every((i) => {
        if (typeof i !== 'object' || i === null) return false
        const item = i as Record<string, unknown>
        return (
          typeof item.text === 'string' &&
          (item.insertable === undefined || typeof item.insertable === 'boolean')
        )
      })
    )
  }
  return false
}

/**
 * Whether a tool applies to a selection of `kind`, or to none (`null`) (FR-23).
 * @internal
 */
export function toolApplies(tool: ToolContribution, kind: SelectionKind | null): boolean {
  if (kind === null) return tool.worksWithoutSelection
  return tool.appliesTo.includes('any') || tool.appliesTo.includes(kind)
}

/**
 * Where a selection change came from. `pointer`: mouse or trackpad; `keyboard`: arrows, typing,
 * and other keys; `select-all`: Select All; `find`: a find match; `plugin`: a programmatic
 * change with no user event behind it.
 */
export type SelectionOrigin = 'pointer' | 'keyboard' | 'select-all' | 'find' | 'plugin'

/** The main selection range as document offsets into the editor text (`\n` line endings). */
export interface EditorSelection {
  from: number
  to: number
  origin: SelectionOrigin
}

/**
 * One replacement in the editor text: the span `from`..`to` (offsets into the current text,
 * `\n` line endings) becomes `text`. An insert has `from === to`; a delete has `text === ''`.
 */
export interface TextChange {
  from: number
  to: number
  text: string
}

/**
 * The one change that turns `before` into `after`: everything between their common prefix and
 * common suffix. The kernel uses it to apply `vault.process` on the open document as one edit,
 * and main uses the same span to splice a save into the file's bytes (AD-8).
 *
 * @internal
 */
export function changedSpan(before: string, after: string): TextChange {
  const max = Math.min(before.length, after.length)
  let prefix = 0
  while (prefix < max && before.charCodeAt(prefix) === after.charCodeAt(prefix)) prefix++
  let suffix = 0
  while (
    suffix < max - prefix &&
    before.charCodeAt(before.length - 1 - suffix) === after.charCodeAt(after.length - 1 - suffix)
  ) {
    suffix++
  }
  return {
    from: prefix,
    to: before.length - suffix,
    text: after.slice(prefix, after.length - suffix)
  }
}

/**
 * Checks a change set against a document of `length` characters: every change in range, the
 * list sorted by position, and no two overlapping. Throws `editor/bad-change` otherwise.
 * Editor hosts run it in `applyResult`; the fake host runs it in `editor.edit`.
 *
 * @internal
 */
export function checkTextChanges(changes: readonly TextChange[], length: number): void {
  let end = 0
  for (const change of changes) {
    const ok =
      typeof change === 'object' &&
      change !== null &&
      Number.isInteger(change.from) &&
      Number.isInteger(change.to) &&
      typeof change.text === 'string' &&
      change.from >= end &&
      change.to >= change.from &&
      change.to <= length
    if (!ok) {
      throw veneerError(
        EDITOR_ERROR.badChange,
        'Each change must be in range, sorted, and not overlap another'
      )
    }
    end = change.to
  }
}

/**
 * The surface the kernel hands the editor: a raw DOM element (AD-4's escape hatch). The editor
 * fills it and scrolls itself; the kernel never touches what it draws.
 */
export interface EditorMount {
  parent: HTMLElement
}

/** Session-only literal, case-insensitive find over the entire markdown source (FR-59). */
export interface EditorFindSnapshot {
  query: string
  count: number
  /** One-based current match, or zero when there is no current match. */
  current: number
  readOnly: boolean
}

/**
 * One sentence of the open document as a listener would hear it (Epic 66, Story 66.2): `from` and
 * `to` are character offsets into the text `getText` returns, covering the sentence as written
 * (markup and all); `text` is what is spoken, with emphasis marks, link addresses, footnote
 * markers, comments, and code left out. `pause` says what follows it: `'sentence'` (a short beat),
 * `'paragraph'` (a paragraph or list item ends) or `'heading'` (a heading ends).
 */
export interface ReadableSentence {
  from: number
  to: number
  text: string
  pause: 'sentence' | 'paragraph' | 'heading'
}

/**
 * One changed stretch of a document change: `from`..`to` is the replaced range in the text before
 * the change, `inserted` the length of what took its place. A change lists its stretches sorted
 * and apart, so a position maps through them in order (Epic 66, Story 66.2).
 */
export interface ChangedRange {
  from: number
  to: number
  inserted: number
}

/**
 * The kernel's only route to the editor (AD-18). The editor plugin registers a factory; the
 * kernel calls it once with the mount and talks to the result through these methods only.
 * Later stories add coordinates.
 */
export interface EditorHost {
  getFind(): EditorFindSnapshot
  onFindChanged(listener: (snapshot: EditorFindSnapshot) => void): Disposable
  /** Selects the first non-overlapping match at/after the caret, wrapping; origin `find`. */
  setFindQuery(query: string): void
  findNext(backwards?: boolean): void
  /** Removes highlights without changing text, selection, or undo history. */
  clearFind(): void
  /** One isolated undo step; refuses read-only writes. Current replacement skips inserted text. */
  replaceFind(text: string): void
  replaceAllFind(text: string): void
  /** Replaces the whole document with `text` (`\n` line endings) and resets undo history. */
  setDocument(text: string): void
  /**
   * Draws the open document as plain text, with none of the markdown typing help: no list or
   * paragraph Enter, no smart quotes or dash substitutions, no `[[` link completion, and no front
   * matter. The kernel turns it on while a file of a plugin's `documentTypes` is open and off for
   * markdown; a plugin's own editing mode adds what that file type needs. Optional: a host
   * without it draws every document the same. Added in 0.69.0.
   *
   * @example
   * host.setPlainText?.(true)
   */
  setPlainText?(on: boolean): void
  getText(): string
  getSelection(): EditorSelection
  /**
   * Selects `from`..`to` (clamped to the text) with origin `find`, so the selection pill never
   * rises, and scrolls it into view, revealing hidden source it touches like a find match
   * (Story 2.10). Text and undo history are untouched.
   */
  select(from: number, to: number): void
  onSelectionChanged(listener: (selection: EditorSelection) => void): Disposable
  /**
   * Viewport pixel coordinates of the character edge at `pos` (clamped to the text): `left`, and
   * the line's `top` and `bottom`. Null when the position is not rendered or the view is hidden.
   * The kernel places the selection pill with it (FR-14, UX-DR11).
   */
  coordsAtPos(pos: number): { left: number; top: number; bottom: number } | null
  /**
   * Marks `from`..`to` (clamped) with the selection tint whether or not the editor has focus,
   * so a selection stays visible while the selection card holds focus (UX-DR12). The mark
   * follows edits; text, selection, and undo history are untouched.
   */
  setHighlight(from: number, to: number): void
  /** Removes the mark `setHighlight` made. */
  clearHighlight(): void
  /**
   * The sentences of the document that overlap `from`..`to` (clamped), in order, as a listener
   * would hear them (see `ReadableSentence`). The kernel's reader asks for them; a plugin has no
   * use for it. Optional (API 0.79.0): a host without it cannot be read aloud.
   *
   * @example
   * const sentences = host.readableSentences?.(0, host.getText().length) ?? []
   * expect(Array.isArray(sentences)).toBe(true)
   */
  readableSentences?(
    from: number,
    to: number,
    /** Stretches left out of the spoken text (`SpeechReadOptions.skip`, API 0.86.0). */
    skip?: readonly { from: number; to: number }[]
  ): ReadableSentence[]
  /**
   * Tints `range` as the sentence being read aloud and scrolls it into view, without moving the
   * caret or the selection or touching the text and undo history. The tint follows edits. `null`
   * removes it. Optional (API 0.79.0).
   *
   * @example
   * host.setReading?.({ from: 0, to: 12 })
   * host.setReading?.(null)
   */
  setReading?(range: { from: number; to: number } | null): void
  /**
   * Fires after every document change from any source with where the text changed (see
   * `ChangedRange`), so a position held across the change can follow it. Not fired by
   * `setDocument`. Optional (API 0.79.0). The returned `Disposable` stops the listener when
   * disposed.
   *
   * @example
   * const sub = host.onChangedRanges?.((changes) => expect(changes.length > 0).toBe(true))
   * sub?.dispose()
   */
  onChangedRanges?(listener: (changes: ChangedRange[]) => void): Disposable
  /** Fires when the writer changes the text (typing, deleting, pasting). */
  onTyping(listener: () => void): Disposable
  /**
   * Fires for the writer's own keystrokes in the page, never with the text (Story 28.3): a
   * character (or Space), Enter, or Backspace or Delete. Not for shortcuts, undo, paste, or an
   * applied result, and only while the page has focus. Optional: a host without it gives
   * `api.editor.onTyping` nothing.
   */
  onKeystroke?(listener: (kind: TypingKind, detail: TypingDetail) => void): Disposable
  /**
   * Fires after every document change from any source: typing, undo, paste, a plugin edit.
   * Not fired by `setDocument`. The kernel's autosave hangs off this (AD-8).
   */
  onChanged(listener: () => void): Disposable
  /**
   * The destination of the link under the caret (`[text](dest)`, `[text][ref]` resolved through
   * its definition, an autolink, or a bare URL), as written, or null. Story 9.1.
   */
  linkAtCaret(): string | null
  /**
   * Fires with a link's destination when the writer Cmd/Ctrl-clicks it. A plain click only places
   * the cursor and never fires this. The kernel decides what following means (Story 9.1).
   */
  onLinkFollowed(listener: (destination: string) => void): Disposable
  /**
   * Applies `changes` (see `TextChange`; checked with `checkTextChanges`) as one transaction
   * and exactly one undo step that never merges with the writer's typing before or after it,
   * tagged with `source` (e.g. `plugin:<id>`) (AD-8, AD-18). Fires `onChanged`, not
   * `onTyping`. Throws `editor/bad-change` for out-of-range, unsorted, or overlapping changes.
   */
  applyResult(changes: TextChange[], source: string): void
  /** Turns read-only on or off: the editor still shows the text but takes no edits. */
  setReadOnly(on: boolean): void
  /**
   * Draws the document with an editing mode's extension set (see `EditingModeExtension`),
   * replacing the previous mode's (FR-12, AD-7). Only how the text is drawn changes: no new
   * state, no document change, so undo history survives and `onChanged` doesn't fire.
   * `setDocument` keeps the current mode. Throws, leaving the previous mode in place, only for
   * errors raised synchronously by the reconfigure (an invalid extension value, a throwing
   * `StateField.create`); CM6 catches and only logs errors in view plugins and decoration
   * providers. The kernel calls it; plugins use `api.editor.registerMode`.
   */
  setMode(extension: EditingModeExtension): void
  /**
   * Replaces the available fenced-block renderers (Story 9.4, AD-19). The editor asks the one
   * that best matches each top-level fenced block (see `BlockRendererContribution`) and draws its
   * result without changing the text or the undo history. The kernel calls it when a renderer
   * registers or goes away, and when a host mounts.
   */
  setBlockRenderers(entries: BlockRendererEntry[]): void
  /**
   * Replaces the available syntax contributions (Story 22.4): the editor draws their patterns
   * over the lines in view and asks the rendering ones for their views, without changing the
   * text or the undo history. The kernel calls it when a plugin's syntax registers or goes away,
   * and when a host mounts.
   */
  setSyntax(entries: SyntaxEntry[]): void
  /**
   * Draws a plugin's marks over the real text (Story 9.17): a tint and an underline per kind, no
   * borders. `owner` is the plugin ID and `setId` the plugin's name for the set; setting a set
   * replaces its previous marks, and an empty list clears it. Ranges are clamped to the text, the
   * marks follow edits, and the text, selection, and undo history are untouched. `setDocument`
   * drops every mark.
   */
  setMarks(owner: string, setId: string, marks: Mark[]): void
  /** Removes every mark of `owner`'s sets. */
  clearMarks(owner: string): void
  /**
   * Draws a plugin's text styles over the real text (Story 53.3, AD-7): line layout (indent,
   * width, alignment, typewriter face) and inline weight, capitals, and dimming from a closed
   * vocabulary (see `TextStyle`). Setting a set replaces its previous styles, and an empty list
   * clears it. The styles follow edits until the plugin sets them again; the text, selection,
   * and undo history are untouched. `setDocument` drops every set. Optional (API 0.69.0): a host
   * without it draws plain lines.
   */
  setTextStyles?(owner: string, setId: string, styles: TextStyle[]): void
  /** Removes every text style of `owner`'s sets. Optional like `setTextStyles`. */
  clearTextStyles?(owner: string): void
  /**
   * Draws a plugin's line notes in the page margin (API 0.87.0): faint text at the right edge beside
   * a line, or at the line's end when the window leaves no margin. Setting a set replaces it; an
   * empty list clears it. Notes follow edits and `setDocument` drops every set. Optional.
   */
  setLineNotes?(owner: string, setId: string, notes: LineNote[]): void
  /** Removes every line note of `owner`'s sets. Optional like `setLineNotes`. */
  clearLineNotes?(owner: string): void
  /**
   * Hands the editor the hooks it asks while a plugin's own file type is open (Story 53.4): `key`
   * when the writer presses Enter, Tab, or Shift-Tab (an answer is applied as one transaction and
   * the key does nothing else) and `complete` after each change (an answer is drawn as a popup
   * list under the caret, never as ghost text; Enter or Tab writes the chosen row, Esc closes
   * it). `null` removes them. Optional (API 0.69.0): a host without it types as usual.
   */
  setInputHooks?(hooks: EditorInputHooks | null): void
  /** Fires when the writer plainly clicks a mark: the caret still moves. */
  onMarkClick(listener: (owner: string, setId: string, markId: string) => void): Disposable
  focus(): void
  /** Tears the editor down and removes it from the mount. */
  destroy(): void
}

/** What a mark means; the kernel picks the tint (`--vn-kind-<kind>`), a plugin never passes a color. */
export type MarkKind = 'note' | 'flag' | 'change'

/**
 * A range of the open document a plugin marks (Story 9.17). `from` and `to` are character
 * offsets into the text `api.editor.getText` returns (`\n` endings); `id` is unique within the set.
 * `id` and `label` are at most 1000 characters each.
 */
export interface Mark {
  id: string
  from: number
  to: number
  kind: MarkKind
  /** Shown as a tooltip on the marked text. */
  label?: string
  /**
   * Text that is no longer in the document, drawn at this spot as a struck-through inline widget in
   * the theme's removed color (0.109.0). A mark with `removed` is a point: `to` equals `from`. The
   * widget is not part of the text: the cursor steps over it, copying leaves it out, and it never
   * enters the file or the undo history. At most `MAX_REMOVED_LENGTH` characters are drawn (the
   * rest shows as "...N more words", the whole text in the tooltip).
   */
  removed?: string
  /**
   * Draws this mark stronger than the others (0.110.0): the same kind's color, deeper, with a
   * heavier underline, for the one passage that is chosen among several. Only its look changes, so
   * setting the set again with a different mark strong moves nothing.
   *
   * @example
   * const marks = [
   *   { id: 'n1', from: 0, to: 12, kind: 'note' as const, strong: true },
   *   { id: 'n2', from: 40, to: 52, kind: 'note' as const }
   * ]
   * api.editor.setMarks('my-plugin:notes', marks)
   */
  strong?: boolean
}

/** At most this many marks per plugin, across all its sets (Story 9.17). */
export const MAX_MARKS = 3000

/** The most characters of a mark's `removed` text the page draws; the tooltip keeps all of it (0.109.0). */
export const MAX_REMOVED_LENGTH = 2000

const MARK_KINDS: readonly string[] = ['note', 'flag', 'change']

/**
 * Checks the marks handed to `api.editor.setMarks` and copies them. `others` is how many marks
 * the plugin's other sets already hold. Returns the marks, or a plain sentence saying why not.
 *
 * @internal
 */
export function checkMarks(
  raw: unknown,
  others = 0
): { ok: true; marks: Mark[] } | { ok: false; message: string } {
  const bad = (message: string): { ok: false; message: string } => ({ ok: false, message })
  if (!Array.isArray(raw)) return bad('Marks must be a list.')
  if (raw.length + others > MAX_MARKS) {
    return bad(`A plugin may set at most ${MAX_MARKS} marks.`)
  }
  const ids = new Set<string>()
  const marks: Mark[] = []
  for (const item of raw) {
    const m = (typeof item === 'object' && item !== null ? item : {}) as Record<string, unknown>
    if (typeof m.id !== 'string' || m.id === '' || ids.has(m.id)) {
      return bad('Every mark needs an id that no other mark in its set uses.')
    }
    if (m.id.length > MAX_VIEW_TEXT)
      return bad(`A mark’s id is at most ${MAX_VIEW_TEXT} characters.`)
    ids.add(m.id)
    if (m.removed !== undefined && (typeof m.removed !== 'string' || m.removed === '')) {
      return bad('A mark’s removed text must be non-empty text.')
    }
    const point = typeof m.removed === 'string'
    if (
      typeof m.from !== 'number' ||
      typeof m.to !== 'number' ||
      !Number.isInteger(m.from) ||
      !Number.isInteger(m.to) ||
      m.from < 0 ||
      (point ? m.to !== m.from : m.to <= m.from)
    ) {
      return bad(
        point
          ? 'A mark with removed text sits at one spot: `to` equals `from`.'
          : 'A mark needs a range: whole numbers with `to` after `from`.'
      )
    }
    if (typeof m.kind !== 'string' || !MARK_KINDS.includes(m.kind)) {
      return bad('A mark’s kind is note, flag, or change.')
    }
    if (m.label !== undefined && typeof m.label !== 'string') {
      return bad('A mark’s label must be text.')
    }
    if (typeof m.label === 'string' && m.label.length > MAX_VIEW_TEXT) {
      return bad(`A mark’s label is at most ${MAX_VIEW_TEXT} characters.`)
    }
    if (m.strong !== undefined && typeof m.strong !== 'boolean') {
      return bad('A mark’s strong is true or false.')
    }
    const mark: Mark = { id: m.id, from: m.from, to: m.to, kind: m.kind as MarkKind }
    if (typeof m.label === 'string' && m.label !== '') mark.label = m.label
    if (typeof m.removed === 'string') mark.removed = m.removed
    if (m.strong === true) mark.strong = true
    marks.push(mark)
  }
  return { ok: true, marks }
}

/** At most this many text styles per plugin, across all its sets (Story 53.3). */
export const MAX_TEXT_STYLES = 20000

/** The longest text `api.editor.setStatus` shows, in characters (Story 53.5). */
export const MAX_STATUS_LENGTH = 80

/**
 * Cleans the text handed to `api.editor.setStatus`: one line, at most `MAX_STATUS_LENGTH` characters.
 * @example
 * ```ts
 * console.log(cleanStatus('Page 3\nof 90')) // 'Page 3 of 90'
 * console.log(cleanStatus(null) === '') // true
 * ```
 */
export function cleanStatus(text: string | null | undefined): string {
  if (typeof text !== 'string') return ''
  const oneLine = Array.from(text.replace(/\s+/g, ' '))
    .filter((c) => c >= ' ' && c !== '\u007f')
    .join('')
  return oneLine.trim().slice(0, MAX_STATUS_LENGTH)
}

/**
 * How the kernel draws a range of the open document (Story 53.3, API 0.69.0, AD-4, AD-7): a
 * closed vocabulary, never CSS and never a color, so the host's look and the writer's theme stay
 * in charge. `from` and `to` are character offsets into the text `api.editor.getText` returns.
 * With `scope: 'line'` the style covers every whole line the range touches and may set `face`,
 * `indent`, `width`, and `align`; with `scope: 'text'` (the default) it covers just the range.
 * `weight`, `caps`, and `dim` work in both. `caps` draws lower case as capitals without changing
 * the text.
 */
export interface TextStyle {
  from: number
  to: number
  /** `line` styles whole lines; `text` (the default) only the range. */
  scope?: 'line' | 'text'
  /** Line only: `typewriter` draws the line in a Courier-style face (a screenplay page). */
  face?: 'typewriter'
  /** Line only: columns of space on the left, in characters of the line's face (0 to 120). */
  indent?: number
  /** Line only: the line's text is at most this many characters wide after the indent (1 to 200); the block is centered on the page. */
  width?: number
  /** Line only: where the text sits inside its width. */
  align?: 'left' | 'center' | 'right'
  weight?: 'bold'
  caps?: boolean
  /** Draw the text in the muted color; `off-caret` only while the caret is not on the range's line, so it shows raw where the writer is typing. */
  dim?: boolean | 'off-caret'
  /** Text only (API 0.87.0): a small mark above each character of the range, for stress marks in a poem. `stress` is a solid mark, `slack` an open one. Never changes the line height. */
  accent?: 'stress' | 'slack'
  /** Text only (API 0.87.0): the range's color from the theme's syntax colors, so a mode can color its syntax without naming a color. */
  tone?: TextTone
}

/** The theme colors a `TextStyle.tone` names (API 0.87.0). */
export const TEXT_TONES = [
  'accent',
  'keyword',
  'variable',
  'function',
  'string',
  'comment'
] as const

/** One of `TEXT_TONES`. */
export type TextTone = (typeof TEXT_TONES)[number]

/**
 * Checks the styles handed to `api.editor.setTextStyles` and copies them. `others` is how many
 * styles the plugin's other sets already hold. Returns the styles, or a plain sentence saying why not.
 *
 * @internal
 */
export function checkTextStyles(
  raw: unknown,
  others = 0
): { ok: true; styles: TextStyle[] } | { ok: false; message: string } {
  const bad = (message: string): { ok: false; message: string } => ({ ok: false, message })
  if (!Array.isArray(raw)) return bad('Text styles must be a list.')
  if (raw.length + others > MAX_TEXT_STYLES) {
    return bad(`A plugin may set at most ${MAX_TEXT_STYLES} text styles.`)
  }
  const num = (v: unknown, min: number, max: number): v is number =>
    typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max
  const styles: TextStyle[] = []
  for (const item of raw) {
    const m = (typeof item === 'object' && item !== null ? item : {}) as Record<string, unknown>
    if (
      !num(m.from, 0, Number.MAX_SAFE_INTEGER) ||
      !num(m.to, 0, Number.MAX_SAFE_INTEGER) ||
      m.to <= m.from
    ) {
      return bad('A text style needs a range: whole numbers with `to` after `from`.')
    }
    const style: TextStyle = { from: m.from, to: m.to }
    if (m.scope !== undefined) {
      if (m.scope !== 'line' && m.scope !== 'text')
        return bad('A text style’s scope is line or text.')
      style.scope = m.scope
    }
    const lineOnly = style.scope === 'line'
    if (m.face !== undefined) {
      if (m.face !== 'typewriter' || !lineOnly)
        return bad('A text style’s face is typewriter, on a line style.')
      style.face = 'typewriter'
    }
    if (m.indent !== undefined) {
      if (!num(m.indent, 0, 120) || !lineOnly)
        return bad('A line style’s indent is a whole number from 0 to 120.')
      style.indent = m.indent
    }
    if (m.width !== undefined) {
      if (!num(m.width, 1, 200) || !lineOnly)
        return bad('A line style’s width is a whole number from 1 to 200.')
      style.width = m.width
    }
    if (m.align !== undefined) {
      if ((m.align !== 'left' && m.align !== 'center' && m.align !== 'right') || !lineOnly) {
        return bad('A line style’s align is left, center, or right.')
      }
      style.align = m.align
    }
    if (m.weight !== undefined) {
      if (m.weight !== 'bold') return bad('A text style’s weight is bold.')
      style.weight = 'bold'
    }
    if (m.caps !== undefined) {
      if (typeof m.caps !== 'boolean') return bad('A text style’s caps is true or false.')
      style.caps = m.caps
    }
    if (m.dim !== undefined) {
      if (m.dim !== true && m.dim !== false && m.dim !== 'off-caret') {
        return bad('A text style’s dim is true, false, or off-caret.')
      }
      style.dim = m.dim
    }
    if (m.accent !== undefined) {
      if ((m.accent !== 'stress' && m.accent !== 'slack') || lineOnly) {
        return bad('A text style’s accent is stress or slack, on a text style.')
      }
      style.accent = m.accent
    }
    if (m.tone !== undefined) {
      if (!(TEXT_TONES as readonly unknown[]).includes(m.tone) || lineOnly) {
        return bad(`A text style’s tone is one of ${TEXT_TONES.join(', ')}, on a text style.`)
      }
      style.tone = m.tone as TextTone
    }
    styles.push(style)
  }
  return { ok: true, styles }
}

/** At most this many line notes per plugin, across all its sets (API 0.87.0). */
export const MAX_LINE_NOTES = 5000

/** The longest line note, in characters (API 0.87.0). */
export const MAX_LINE_NOTE_LENGTH = 16

/**
 * A faint note at the right edge of the page, beside one line (API 0.87.0, AD-4): a syllable count,
 * a rhyme letter. `at` is an offset anywhere in the line. It is drawn by the editor, never
 * clickable, never selected or copied.
 */
export interface LineNote {
  at: number
  /** At most 16 characters on one line (cut and cleaned like `cleanStatus`). */
  text: string
  tone?: 'muted' | 'accent' | 'flag'
}

/**
 * Checks the notes handed to `api.editor.setLineNotes` and copies them, cutting each text to one line of at most `MAX_LINE_NOTE_LENGTH` characters. `others` is how many notes the plugin's other sets hold.
 *
 * @internal
 */
export function checkLineNotes(
  raw: unknown,
  others = 0
): { ok: true; notes: LineNote[] } | { ok: false; message: string } {
  const bad = (message: string): { ok: false; message: string } => ({ ok: false, message })
  if (!Array.isArray(raw)) return bad('Line notes must be a list.')
  if (raw.length + others > MAX_LINE_NOTES) {
    return bad(`A plugin may set at most ${MAX_LINE_NOTES} line notes.`)
  }
  const notes: LineNote[] = []
  for (const item of raw) {
    const m = (typeof item === 'object' && item !== null ? item : {}) as Record<string, unknown>
    if (typeof m.at !== 'number' || !Number.isInteger(m.at) || m.at < 0) {
      return bad('A line note needs `at`, a whole number offset into the text.')
    }
    if (typeof m.text !== 'string') return bad('A line note needs `text`.')
    const text = Array.from(m.text.replace(/\s+/g, ' '))
      .filter((c) => c >= ' ' && c !== '\u007f')
      .join('')
      .trim()
      .slice(0, MAX_LINE_NOTE_LENGTH)
    const note: LineNote = { at: m.at, text }
    if (m.tone !== undefined) {
      if (m.tone !== 'muted' && m.tone !== 'accent' && m.tone !== 'flag') {
        return bad('A line note’s tone is muted, accent, or flag.')
      }
      note.tone = m.tone
    }
    if (text !== '') notes.push(note)
  }
  return { ok: true, notes }
}

/** The keys a plugin's editing mode may answer (Story 53.4): `Enter`, `Tab`, and `Shift-Tab`. */
export type EditorKey = 'Enter' | 'Tab' | 'Shift-Tab'

/** What `api.editor.onKey` handlers are given: the key the writer pressed in the page. */
export interface KeyEvent {
  key: EditorKey
}

/**
 * What a key handler returns to take a key (Story 53.4, API 0.69.0, AD-8): the edit as data. The
 * kernel applies `changes` (offsets into `getText`, sorted, not overlapping) as one editor
 * transaction and puts the caret at `caret` (an offset in the text after the changes). Returning
 * `null` leaves the key to its normal job.
 */
export interface KeyEdit {
  changes: TextChange[]
  caret?: number
}

/** At most this many options in one completion list (Story 53.4). */
export const MAX_COMPLETION_OPTIONS = 30

/** One row of the completion popup: what it shows and what it writes. */
export interface CompletionOption {
  /** The row's text; written when `insert` is not given. */
  label: string
  /** A short muted note after the label, such as where a name comes from. */
  detail?: string
  /** What replaces the typed text; the label when absent. */
  insert?: string
}

/** What `api.editor.onComplete` handlers are given: where the caret is (an offset into `getText`). */
export interface CompleteEvent {
  head: number
}

/**
 * The completion list a handler returns (Story 53.4, AD-4): `from` to the caret is the text the
 * writer has typed, and choosing a row replaces it. The kernel draws the list as a popup under
 * the caret, never as gray text in the line. Return `null` for no popup.
 */
export interface CompletionList {
  from: number
  options: CompletionOption[]
}

/**
 * Checks what a key handler returned and copies it, or returns null when it is not a valid edit
 * for a text of `length` characters (a bad edit is ignored, never half applied).
 *
 * @internal
 *
 * @example
 * ```ts
 * const edit = checkKeyEdit({ changes: [{ from: 0, to: 0, text: 'x' }], caret: 1 }, 5)
 * console.log(edit?.caret) // 1
 * console.log(checkKeyEdit({ changes: [{ from: 0, to: 9, text: 'x' }] }, 5)) // null (out of range)
 * ```
 */
export function checkKeyEdit(raw: unknown, length: number): KeyEdit | null {
  if (typeof raw !== 'object' || raw === null) return null
  const m = raw as { changes?: unknown; caret?: unknown }
  if (!Array.isArray(m.changes) || m.changes.length === 0) return null
  const changes: TextChange[] = []
  for (const c of m.changes as TextChange[]) {
    if (typeof c !== 'object' || c === null) return null
    changes.push({ from: c.from, to: c.to, text: c.text })
  }
  try {
    checkTextChanges(changes, length)
  } catch {
    return null
  }
  const edit: KeyEdit = { changes }
  if (m.caret !== undefined) {
    if (typeof m.caret !== 'number' || !Number.isInteger(m.caret) || m.caret < 0) return null
    edit.caret = m.caret
  }
  return edit
}

/**
 * Checks what a completion handler returned and copies it: `from` must be a whole number from 0 to
 * `head`, and there must be at least one option with a text label. At most `MAX_COMPLETION_OPTIONS`
 * rows are kept. Returns null when it is not a usable list.
 *
 * @internal
 *
 * @example
 * ```ts
 * const list = checkCompletionList({ from: 2, options: [{ label: 'ANNA' }] }, 5)
 * console.log(list?.options.length) // 1
 * console.log(checkCompletionList({ from: 6, options: [{ label: 'ANNA' }] }, 5)) // null (starts after the caret)
 * ```
 */
export function checkCompletionList(raw: unknown, head: number): CompletionList | null {
  if (typeof raw !== 'object' || raw === null) return null
  const m = raw as { from?: unknown; options?: unknown }
  if (typeof m.from !== 'number' || !Number.isInteger(m.from) || m.from < 0 || m.from > head) {
    return null
  }
  if (!Array.isArray(m.options)) return null
  const options: CompletionOption[] = []
  for (const o of m.options as CompletionOption[]) {
    if (typeof o !== 'object' || o === null || typeof o.label !== 'string' || o.label === '') {
      continue
    }
    const option: CompletionOption = { label: o.label.slice(0, MAX_VIEW_TEXT) }
    if (typeof o.detail === 'string' && o.detail !== '') option.detail = o.detail.slice(0, 80)
    if (typeof o.insert === 'string') option.insert = o.insert
    options.push(option)
    if (options.length >= MAX_COMPLETION_OPTIONS) break
  }
  return options.length === 0 ? null : { from: m.from, options }
}

/**
 * What the kernel hands the editor to ask a plugin's editing mode (Story 53.4, AD-4, AD-8): the
 * plugin answers with data, the editor applies and draws it. Keys are asked only while a file of a
 * plugin's `documentTypes` is open; completion is asked in markdown too (Story 54.4).
 */
export interface EditorInputHooks {
  /** The writer pressed `key`: an edit to apply as one transaction, or null for the key's normal job. */
  key(key: EditorKey): KeyEdit | null
  /** The caret is at `head` after a change: a list for the popup, or null. */
  complete(head: number): CompletionList | null
}

export type EditorHostFactory = (mount: EditorMount) => EditorHost

/**
 * True for a source that names a remote resource: an `http:`/`https:` URL or a
 * protocol-relative `//host/…` one. Such a source never loads directly; it goes through
 * `api.resources.imageSource` (AD-16).
 *
 * @internal
 */
export function isRemoteSource(src: string): boolean {
  const s = src.trim()
  if (s.startsWith('//')) return true
  return /^https?:/i.test(s)
}

/**
 * True for a source that names a file relative to the document, like `cat.png` or
 * `../assets/My%20Cat.jpg`: no scheme, not absolute (`/`, `\`, `~`), not a bare fragment or
 * query. Such an image loads only through the kernel's scope-checked document scheme (FR-62,
 * AD-6); absolute paths and `file:` never load.
 *
 * @internal
 */
export function isRelativeSource(src: string): boolean {
  const s = src.trim()
  if (s === '' || isRemoteSource(s)) return false
  if (/^[/\\~#?]/.test(s)) return false
  return !/^[a-z][a-z0-9+.-]*:/i.test(s)
}

/**
 * How documents' HTML and images reach the page (FR-46, AD-16). The kernel decides; plugins
 * never load a remote resource themselves.
 */
export interface ResourcesApi {
  /**
   * Sanitizes untrusted HTML into an inert fragment: no scripts, styles, frames, forms, event
   * handlers, `style` attributes, or link targets. Images in it follow `imageSource`; a
   * blocked remote one becomes the kernel's placeholder.
   *
   * @example
   * ```ts
   * const fragment = api.resources.sanitizeHtml('<p onclick="x()">Hi <script>bad()</script></p>')
   * mount.append(fragment)
   * ```
   */
  sanitizeHtml(html: string): DocumentFragment
  /**
   * An SVG drawing (a diagram's output) as an inert fragment (Story 9.6, AD-16): like
   * `sanitizeHtml`, but it keeps what a drawing needs to look right, its `<style>` and `style`
   * attributes and its ids, and drops scripts, `foreignObject`, images, animation, event
   * handlers, links, and any CSS `url()` that isn't a `#fragment` or `@import`, so nothing in it
   * can run or load. The fragment is the SVG element, or empty if nothing survives.
   *
   * @example
   * ```ts
   * const fragment = api.resources.sanitizeSvg('<svg viewBox="0 0 4 4"><circle r="2" cx="2" cy="2"/></svg>')
   * mount.append(fragment)
   * ```
   */
  sanitizeSvg(svg: string): DocumentFragment
  /**
   * The `src` to give an `<img>` for a document's image source: a kernel-owned URL for an
   * allowed remote one or a relative one (`isRelativeSource`, read from the open document's
   * folder, FR-62), the source itself for `data:image/*`, and null otherwise. Null for a
   * remote source (`isRemoteSource`) means it is blocked: draw a quiet placeholder. Any other
   * null source stays as text.
   *
   * @example
   * ```ts
   * const src = api.resources.imageSource(markdownImageUrl)
   * if (src !== null) img.src = src
   * ```
   */
  imageSource(src: string): string | null
  /**
   * Fires when the remote allowance changes; re-render images and HTML.
   * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
   *
   * @example
   * ```ts
   * api.resources.onChanged(() => rerenderImages())
   * ```
   */
  onChanged(listener: () => void): Disposable
  /**
   * Re-reads the project's images from disk (Story 13.5): `imageSource` gives fresh URLs from
   * now on and every `onChanged` listener fires, so a plugin that drew images redraws them. Text
   * and undo history are untouched.
   *
   * @example
   * ```ts
   * api.commands.handle('my-plugin:reload-images', () => api.resources.reload())
   * ```
   */
  reload(): void
}
export type EventListener = (event: VeneerEvent) => unknown

/**
 * What the kernel tells a plugin that chooses where a pasted or dropped image is saved
 * (Story 17.2): `document` is the open document's project path, `name` the file name core would
 * use (a dropped file's own name, else `image-YYYYMMDD-HHMMSS.png`-style), and `siteRoot`
 * whether the project has a site root set (`veneer:site-root`).
 */
export interface ImageDestinationRequest {
  document: string
  name: string
  siteRoot: boolean
}

/**
 * A folder a plugin picks for an image (Story 17.2). `folder` is relative, with `/` separators,
 * under `base`: `'project'` is the project root; `'site'` is the project's site root, and the
 * link is written in site-root form (`/images/2026/x.png`). Main checks that the folder stays
 * inside that base (AD-6); a folder outside it is refused with a notice and the image is saved
 * the usual way.
 */
export interface ImageDestination {
  folder: string
  base: 'project' | 'site'
}

/** An image-destination handler: a destination, or `undefined` for the default. */
export type ImageDestinationHandler = (
  request: ImageDestinationRequest
) => ImageDestination | undefined | Promise<ImageDestination | undefined>

/** What `api.vault.saveImage` resolves to: the pieces of `![alt](link)`. */
export interface SavedImage {
  /** Relative to the document, `/` separators, percent-encoded: ready for `(...)`. */
  link: string
  /** The file's stem, escaped for `[...]`. */
  alt: string
}

/** The largest image `api.vault.saveImage` accepts, in bytes (FR-62). */
export const MAX_IMAGE_BYTES = 25 * 1024 * 1024

/** What `api.vault.saveAttachment` resolves to: the pieces of `[label](link)` (Story 13.4). */
export interface SavedAttachment {
  /** Ready for `(...)`: relative to the document, wrapped in `<...>` when the path has a space. */
  link: string
  /** The saved file's name, escaped for `[...]`. */
  label: string
}

/** The largest file `api.vault.saveAttachment` accepts, in bytes (Story 13.4). */
export const MAX_ATTACHMENT_BYTES = 100 * 1024 * 1024

/** What a plugin receives in `onload`. Every method that registers returns a `Disposable`. */
export interface PluginApi {
  readonly pluginId: string
  readonly apiVersion: string
  readonly commands: {
    /**
     * Attaches the handler for a command declared in this plugin's manifest. An ID the
     * manifest doesn't declare throws `plugin/undeclared-contribution` (AD-5).
     *
     * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
     *
     * Return a promise that settles when the work is done: while it is pending, Veneer shows the writer that the command is running and does not start it again.
     *
     * @example
     * ```ts
     * export function onload(api: PluginApi): void {
     *   api.commands.handle('my-plugin:hello', () => {
     *     console.log('Hello from my plugin')
     *   })
     * }
     * ```
     */
    handle(id: string, handler: CommandHandler): Disposable
    /**
     * Runs a registered command by ID, any plugin's or core's, the way the palette does
     * (Story 28.3). Rejects `plugin/unknown-command` for an ID nothing registers; a command that
     * needs a selection fails as it does from the palette.
     *
     * @example
     * ```ts
     * await api.commands.run('veneer:typewriter-mode')
     * ```
     */
    run(id: string): Promise<void>
  }
  readonly tools: {
    /**
     * Attaches the handler for a tool declared in this plugin's manifest
     * (`contributes.tools`). An ID the manifest doesn't declare throws
     * `plugin/undeclared-contribution` (AD-5). The handler returns a `ToolResult` and never
     * touches the page (AD-10).
     *
     * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
     *
     * @example
     * ```ts
     * api.tools.handle('my-plugin:shout', (input) => ({
     *   kind: 'replace',
     *   options: [(input.selection?.text ?? '').toUpperCase()]
     * }))
     * ```
     */
    handle(id: string, handler: ToolHandler): Disposable
  }
  readonly events: {
    /**
     * Listens for a Veneer event by its `domain:past-verb` name. The listener gets the event object; the subscription is a disposable the kernel disposes with the plugin.
     *
     * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
     *
     * @example
     * ```ts
     * api.events.on('vault:saved', (event) => {
     *   const saved = event as VaultSavedEvent
     *   console.log(`${saved.path} saved, ${saved.content.length} characters`)
     * })
     * ```
     */
    on(name: EventName, listener: EventListener): Disposable
  }
  readonly editor: {
    /**
     * Registers the editor host factory (AD-18). Only a plugin whose manifest declares
     * `contributes.editorHost: true` may call it; others get `plugin/undeclared-contribution`
     * (AD-5). The kernel calls the factory once it has a mount.
     *
     * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
     *
     * @example
     * ```ts
     * export function onload(api: PluginApi): void {
     *   api.editor.registerHost((mount) => createMyEditor(mount.parent))
     * }
     * ```
     */
    registerHost(factory: EditorHostFactory): Disposable
    /**
     * Attaches the extension set for an editing mode declared in this plugin's manifest
     * (`contributes.editingModes`, FR-12, AD-5, AD-7). An undeclared ID throws
     * `plugin/undeclared-contribution`; registering one ID twice throws
     * `plugin/duplicate-handler`. The kernel applies it when the writer picks the mode, which
     * activates the plugin first if needed. If applying it throws synchronously (see
     * `EditorHost.setMode`), the previous mode is restored and the plugin fails with one notice;
     * errors CM6 catches itself (view plugins, decoration providers) are only logged. A mode
     * must only draw (see `EditingModeExtension`). Disposing withdraws the mode; if it was showing,
     * the editor falls back to the default mode.
     *
     * @example
     * ```ts
     * api.editor.registerMode('my-plugin:typewriter', typewriterExtensions)
     * ```
     */
    registerMode(id: string, extension: EditingModeExtension): Disposable
    /**
     * Attaches the handler for a fenced-block renderer declared in this plugin's manifest
     * (`contributes.blockRenderers`, Story 9.4, AD-5, AD-19). An undeclared ID throws
     * `plugin/undeclared-contribution`; registering one ID twice throws `plugin/duplicate-handler`.
     * The editor then asks it to draw matching blocks (see `BlockRenderer`). Disposing withdraws it.
     *
     * @example
     * ```ts
     * api.editor.registerBlockRenderer('my-plugin:shout', (block) => ({
     *   kind: 'html',
     *   html: `<p><strong>${block.text.toUpperCase().replace(/[<&]/g, '')}</strong></p>`
     * }))
     * ```
     */
    registerBlockRenderer(id: string, render: BlockRenderer): Disposable
    /**
     * Draws the matches of a syntax contribution (`contributes.syntax` with `render: true`,
     * Story 22.4, AD-5) off the caret line. The handler gets the matched text and groups and
     * returns a `SyntaxView` the kernel draws (text, sanitized HTML or SVG, or a project image);
     * results are cached by match text. It runs after the editor is idle, only for matches in or
     * near the view, and is aborted after `SYNTAX_RENDER_TIMEOUT_MS`; a throw, rejection, or
     * timeout leaves the match as styled text and raises one notice naming the plugin. An
     * undeclared ID throws `plugin/undeclared-contribution`.
     *
     * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
     *
     * @example
     * ```ts
     * api.editor.onRenderSyntax('my-plugin:shout', (match) => ({
     *   kind: 'text',
     *   text: match.groups[0].toUpperCase(),
     *   look: 'chip'
     * }))
     * ```
     */
    onRenderSyntax(id: string, render: SyntaxRenderer): Disposable
    /**
     * Called when the writer clicks the drawn view of a match of syntax contribution `id`. The
     * handler may call `api.workspace.open`, `api.vault`, or anything else it may use; the
     * caret does not move. Undeclared IDs throw `plugin/undeclared-contribution`.
     *
     * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
     *
     * @example
     * ```ts
     * api.editor.onSyntaxClick('my-plugin:tag', (match) => {
     *   void api.workspace.open(`tags/${match.groups[0]}.md`)
     * })
     * ```
     */
    onSyntaxClick(id: string, handler: SyntaxClickHandler): Disposable
    /**
     * The open document's text (`\n` line endings), or null when there is no editor or the
     * page is the untitled page before its first save created a file.
     *
     * @example
     * ```ts
     * const text = api.editor.getText()
     * if (text !== null) console.log(`${text.split(/\s+/).length} words`)
     * ```
     */
    getText(): string | null
    /**
     * The main selection, or null when `getText` would return null.
     * @example
     * ```ts
     * const selection = api.editor.getSelection()
     * if (selection !== null && selection.from !== selection.to) {
     *   console.log('Something is selected')
     * }
     * ```
     */
    getSelection(): EditorSelection | null
    /**
     * Places the caret (`from === to`) or selects `from`..`to` in the open document, clamped to
     * the text, and scrolls it into view (`from` after `to` puts a caret at `to`). The selection pill does not rise (the move is not the
     * writer's own selecting), and text and undo history are untouched. With no document open it
     * does nothing. Reach the editor only through this call, never the page. Added in 0.80.0.
     *
     * @example
     * ```ts
     * const text = api.editor.getText() ?? ''
     * api.editor.select(text.length, text.length)
     * ```
     */
    select(from: number, to: number): void
    /**
     * Fires after any change to the open document's text (typing, undo, paste, a plugin's
     * edit), and when another document shows or none does, including the untitled page getting
     * its file (Story 2.11). It carries nothing: read `getText`, which may now be null. It
     * fires on every keystroke, so debounce heavy work. Disposed with the plugin; a throw fails
     * only this plugin.
     *
     * @example
     * ```ts
     * const subscription = api.editor.onChanged(() => scheduleRecount())
     * // api.editor.onChanged returns a Disposable; the kernel disposes it when the plugin unloads.
     * ```
     */
    onChanged(listener: () => void): Disposable
    /**
     * Fires for the writer's own keystrokes in the page: a character, Enter, or a delete
     * (Story 28.3). Never for undo, paste, or a result the selection box applied, never with
     * the text, and only while the page has focus. Disposed with the plugin.
     *
     * @example
     * ```ts
     * api.editor.onTyping((kind, detail) => {
     *   if (kind === 'enter') api.sound.play('my-plugin:return')
     *   else if (detail.nearLineEnd) api.sound.play('my-plugin:bell')
     * })
     * ```
     *
     * The second argument says whether the caret is near the end of its line on screen
     * (`TypingDetail.nearLineEnd`, 0.65.0); a listener that takes one argument keeps working.
     */
    onTyping(listener: (kind: TypingKind, detail: TypingDetail) => void): Disposable
    /**
     * Fires when the open document's main selection or caret moves, from any origin, while
     * `getSelection` would return non-null (Story 2.11). Disposed with the plugin; a throw fails
     * only this plugin.
     *
     * @example
     * ```ts
     * api.editor.onSelectionChanged((selection) => {
     *   highlightHeadingAt(selection.from)
     * })
     * ```
     */
    onSelectionChanged(listener: (selection: EditorSelection) => void): Disposable
    /**
     * Changes the open document: one transaction and one undo step, tagged `plugin:<id>`,
     * autosaved like typing (AD-8). Offsets are into `getText()`; several changes must be
     * sorted and not overlap. Throws `editor/unavailable` (no document), `vault/read-only`, or
     * `editor/bad-change`, each carrying `pluginId`.
     *
     * @example
     * ```ts
     * api.editor.edit({ from: 0, to: 0, text: '# Title\n\n' })
     * ```
     */
    edit(changes: TextChange | TextChange[]): void
    /**
     * Marks ranges of the open document (Story 9.17): annotations that show in the writing
     * itself. Each mark has an `id` (unique in the set), a `from` and `to` offset into the
     * text `getText` returns, a `kind` (`note`, `flag`, or `change`; the kernel picks the tint),
     * and an optional `label`. Setting a set replaces its marks; `[]` clears it. The kernel
     * draws them over the real text, never changing the text or the undo history, and the marks
     * follow the writer's edits. They go when the document is closed or switched and when the
     * plugin is turned off. A malformed set, or more than 3000 marks in all, throws
     * `plugin/bad-marks` with a plain sentence.
     *
     * @example
     * ```ts
     * const text = api.editor.getText() ?? ''
     * const at = text.indexOf('lighthouse')
     * if (at >= 0) {
     *   api.editor.setMarks('my-plugin:notes', [
     *     { id: 'n1', from: at, to: at + 'lighthouse'.length, kind: 'note', label: 'Check the name' }
     *   ])
     * }
     * ```
     */
    setMarks(setId: string, marks: Mark[]): void
    /**
     * Styles ranges of the open document (Story 53.3): the host-drawn way for a plugin's editing
     * mode to give a file its own look, such as a screenplay page. Each `TextStyle` is a range
     * (`from` and `to` offsets into the text `getText` returns) with a closed set of options:
     * for whole lines (`scope: 'line'`) `face`, `indent`, `width`, and `align`, and for lines or
     * text `weight`, `caps`, and `dim` (`'off-caret'` dims it only while the caret is not on its
     * line). The plugin hands over data and the kernel draws it, never changing the text or the
     * undo history; the styles follow the writer's edits until the plugin sets them again. Setting
     * a set replaces its styles; `[]` clears it. They go when the document is closed or switched
     * and when the plugin is turned off. A malformed set, or more than 20000 styles in all,
     * throws `plugin/bad-text-styles` with a plain sentence.
     *
     * @example
     * ```ts
     * const text = api.editor.getText() ?? ''
     * api.editor.setTextStyles('my-plugin:look', [
     *   { from: 0, to: text.length, scope: 'line', face: 'typewriter', width: 60 },
     *   { from: 0, to: Math.min(20, text.length), scope: 'line', weight: 'bold', caps: true }
     * ])
     * ```
     */
    setTextStyles(setId: string, styles: TextStyle[]): void
    /**
     * Puts faint notes in the page margin, one beside each line named (API 0.87.0): a syllable
     * count, a rhyme letter. Setting a set replaces its notes and an empty list clears it; the
     * notes follow edits. At most `MAX_LINE_NOTES` per plugin; a bad list throws
     * `plugin/bad-line-notes` with a plain sentence.
     * @example
     * ```ts
     * api.editor.setLineNotes('my-plugin:counts', [{ at: 0, text: '10 A', tone: 'muted' }])
     * ```
     */
    setLineNotes(setId: string, notes: LineNote[]): void
    /**
     * Answers Enter, Tab, and Shift-Tab in the page (Story 53.4): the host-drawn way for a plugin's
     * editing mode to type its own way, such as a screenplay's next element. The handler is called
     * with the key while a file of a plugin's `documentTypes` is open, and returns the edit as
     * data, `{ changes, caret }` with offsets into `getText`, or `null` to leave the key alone.
     * The kernel checks it and applies it as one editor transaction (AD-8), so one undo step; a
     * bad answer or a throw is ignored and the key does its normal job. The first live handler
     * that answers wins, so check the open document is yours. Returns a Disposable.
     *
     * @example
     * ```ts
     * api.editor.onKey(({ key }) => {
     *   const at = api.editor.getSelection()
     *   if (key !== 'Tab' || at === null || at.from !== at.to) return null
     *   return { changes: [{ from: at.from, to: at.to, text: '    ' }], caret: at.from + 4 }
     * })
     * ```
     */
    onKey(handler: (event: KeyEvent) => KeyEdit | null | undefined): Disposable
    /**
     * Offers a completion popup in the page (Story 53.4): called after each change in the open
     * document (a file of a plugin's `documentTypes` or a markdown note, so a handler checks the
     * document is one it owns; markdown notes are asked since Story 54.4), with the caret offset, and returns a `CompletionList`
     * (`from` where the typed text starts, and up to 30 `options`) or `null` for no popup. The
     * kernel draws it under the caret (AD-4, never ghost text); Enter or Tab writes the chosen
     * row in place of the text from `from` to the caret, Esc closes it. Keep it quick and
     * synchronous; a throw or a bad list shows nothing. Returns a Disposable.
     *
     * @example
     * ```ts
     * api.editor.onComplete(({ head }) => {
     *   const text = api.editor.getText() ?? ''
     *   const start = text.lastIndexOf('\n', head - 1) + 1
     *   const typed = text.slice(start, head)
     *   if (typed.length < 2 || !'ANNA'.startsWith(typed.toUpperCase())) return null
     *   return { from: start, options: [{ label: 'ANNA', detail: 'character' }] }
     * })
     * ```
     */
    onComplete(handler: (event: CompleteEvent) => CompletionList | null | undefined): Disposable
    /**
     * Shows one short line of text, a readout such as "Page 12 of 104", in a faint, host-drawn spot
     * at the foot of the page (Story 53.5): the kernel draws it, never a plugin, and it takes no
     * clicks. `null` or an empty string clears it. Text is cut to `MAX_STATUS_LENGTH` characters
     * and stripped of line breaks. It belongs to the open document: opening another document or
     * switching project clears it, and so does turning the plugin off, so set it again on
     * `document:opened`. When several plugins set one, the most recent shows.
     *
     * @example
     * ```ts
     * const words = (api.editor.getText() ?? '').split(/\s+/).filter(Boolean).length
     * api.editor.setStatus(`${words} words`)
     * ```
     */
    setStatus(text: string | null): void
    /**
     * Called with a mark's `id` when the writer clicks one of this plugin's marks in set
     * `setId`; the caret still moves. The plugin decides what to show.
     *
     * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
     *
     * @example
     * ```ts
     * api.editor.onMarkClick('my-plugin:notes', (markId) => {
     *   api.surfaces.show('my-plugin:notes-panel')
     *   console.log(`Clicked ${markId}`)
     * })
     * ```
     */
    onMarkClick(setId: string, handler: (markId: string) => unknown): Disposable
  }
  readonly vault: {
    /**
     * Read-modify-write of the document at `path` (an API path: project-relative, or absolute
     * for a loose file) (AD-8). `fn` gets the current text (`\n` endings) and returns the new
     * text; the promise resolves to it. The open document changes through the editor as one
     * undo step; a closed one is written atomically by main, changing only the edited bytes and
     * keeping line endings, BOM, and encoding, then `vault:saved` is emitted. If the file
     * changes between the read and the write, `fn` runs again (up to three tries). Returning
     * the same text writes nothing; line endings in the returned text are normalized to `\n`.
     * Only documents (`.md`, `.markdown`, and a file type a plugin declares in `documentTypes`) can be processed. Rejects, carrying
     * `pluginId`, with:
     * - `vault/out-of-scope`: outside the project or loose folder, or not a document;
     * - `vault/read-failed`: the file is missing or can't be read; `vault/write-failed`;
     * - `vault/read-only`: not UTF-8 (or UTF-16 with a BOM);
     * - `vault/changed`: still changing after three tries;
     * - `vault/document-open`: open in the editor but not the active document;
     * - `editor/bad-change`: `fn` returned something other than a string;
     * - `editor/unavailable`: no document handle; `plugin/unavailable`: the plugin is disabled
     *   or failed.
     * If `fn` throws, rejects with that error and nothing changes.
     *
     * @example
     * ```ts
     * const next = await api.vault.process('notes/todo.md', (text) => text.replace('- [ ] ship', '- [x] ship'))
     * ```
     */
    process(path: string, fn: (text: string) => string): Promise<string>
    /**
     * The text of the document at `path` as of its last save: what is on disk, with `\n`
     * endings, the same text a `vault:saved` event for that save carried (FR-55, AD-8). An open
     * document's unsaved edits are not in it. The Story 7.6 foundation for a history plugin
     * that reads what each save wrote. Only documents (markdown, or a plugin's `documentTypes`); rejects, carrying `pluginId`,
     * with `vault/out-of-scope`, `vault/read-failed`, `vault/read-only` (not UTF-8, or UTF-16
     * without a BOM), or `plugin/unavailable`.
     *
     * @example
     * ```ts
     * const savedText = await api.vault.read('chapters/one.md')
     * console.log(`${savedText.length} characters on disk`)
     * ```
     */
    read(path: string): Promise<string>
    /**
     * Saves the open document now, if it has unsaved typing, and resolves once it is on disk,
     * so a following `vault.read` returns what the page shows (Story 9.19). With nothing open
     * or nothing unsaved it resolves at once. Rejects `vault/write-failed` when the save fails.
     *
     * @example
     * ```ts
     * await api.vault.saveNow()
     * const chapter = await api.vault.read('chapters/one.md')
     * ```
     */
    saveNow(): Promise<void>
    /**
     * An image file's bytes, for an export that sends a chapter's pictures or a cover (Story
     * 9.19). A `.docx` file's bytes are read the same way (Story 30.6), and so are an `.epub` (a zip)
     * and a `.pdf`, which a program such as pandoc wrote into the project (Story 54.6). `path` is an API path inside the open project, or inside a loose file's own folder:
     * stricter than the page, which may show `../images/x.png` from outside it. Only the image
     * types the editor draws (PNG, JPEG, GIF, WebP, SVG), whose bytes must really be an image (or
     * a real zip or PDF),
     * up to 100 MB. Anything else rejects `vault/out-of-scope` (or `vault/too-large`).
     *
     * @example
     * ```ts
     * const cover = await api.vault.readFile('images/cover.png')
     * console.log(`${cover.byteLength} bytes`)
     * ```
     */
    readFile(path: string): Promise<Uint8Array>
    /**
     * A small site file's text, for a plugin that reads a project's own configuration (Story
     * 51.2): `_config.yml`, a data file, a layout. Only `.yml`, `.yaml`, `.json`, `.toml`, `.html`,
     * `.htm`, `.liquid`, `.txt`, `.csv`, and `.xml` files (and, since 0.71.0, a bibliography: `.bib`, `.bibtex`, and `.csl`; and, since 0.72.0, a Docusaurus `sidebars.js`, `.ts`, `.cjs`, or `.mjs`, so a plugin can tell a hand-written sidebar from an autogenerated one, never written), at most 2 MiB, inside the project (or a
     * loose file's own folder); read-only, with `\n` as read from disk and any byte-order mark
     * dropped. A markdown document is read with `read`. Rejects `vault/out-of-scope` (outside, a
     * link out, or another type), `vault/too-large`, or `vault/read-failed` (missing). Added in
     * 0.68.0.
     *
     * @example
     * ```ts
     * const config = api.yaml.parse(await api.vault.readText('_config.yml'))
     * ```
     */
    readText(path: string): Promise<string>
    /**
     * Writes a small site file's text, for a plugin that edits a project's own configuration
     * (Story 55.1): a Docusaurus `_category_.json`, a data file. The same types `readText` reads
     * (`.yml`, `.yaml`, `.json`, `.toml`, `.html`, `.htm`, `.liquid`, `.txt`, `.csv`, `.xml`,
     * `.bib`, `.bibtex`, `.csl`; never a markdown document, which `process` owns), at most 2 MiB,
     * inside the project, in an existing folder, never under a dot-named folder. The text is
     * written with `\n` line breaks and the file's own line endings, encoding, and byte-order
     * mark are kept; a new file is UTF-8. The write is atomic and is one action the writer may be
     * asked to allow. Rejects `vault/out-of-scope` (outside, a dot-named folder, or another
     * type), `vault/too-large`, `vault/document-open` (the file is open in the editor, which owns
     * it), `vault/read-only`, or `vault/write-failed`. Added in 0.72.0.
     *
     * @example
     * ```ts
     * await api.vault.writeText('docs/guide/_category_.json', JSON.stringify({ label: 'Guide', position: 2 }, null, 2))
     * ```
     */
    writeText(path: string, text: string): Promise<void>
    /**
     * Saves image bytes for the open document (FR-62, AD-14) and resolves to the markdown to
     * insert: `![alt](link)`. Main writes the file into the document's own folder, or the
     * project's `imageFolder` from `.veneer/config.json`, and never overwrites (a clash gets
     * `-2`, `-3`). The type is sniffed from the bytes: PNG, JPEG, GIF, WebP, or SVG, at most
     * `MAX_IMAGE_BYTES`. `name` is a dropped file's own name, made filesystem-safe; without it
     * the image was pasted and is named `image-YYYYMMDD-HHMMSS.<ext>`. `link` is relative to the
     * document, with `/` separators and unsafe characters percent-encoded; `alt` is the file's
     * stem, with `\`, `[`, and `]` escaped. On the untitled page the kernel first creates its
     * file. On failure the kernel raises one notice; the promise rejects, carrying `pluginId`,
     * with `vault/not-image`, `vault/too-large`, `vault/bad-image-folder`, `vault/write-failed`,
     * `vault/read-only`, `vault/unknown-document` (the document was switched or closed while
     * saving), `editor/unavailable` (no document), or `plugin/unavailable`.
     *
     * @example
     * ```ts
     * const { link, alt } = await api.vault.saveImage(pngBytes, 'cover.png')
     * api.editor.edit({ from: 0, to: 0, text: `![${alt}](${link})` })
     * ```
     */
    saveImage(bytes: Uint8Array, name?: string): Promise<SavedImage>
    /**
     * Chooses where pasted and dropped images are saved (Story 17.2). Needs
     * `contributes.imageDestination: true` in the manifest, which also activates the plugin when
     * an image arrives. The kernel asks with the document, the file name, and whether a site
     * root is set; return a folder under the project or the site root, or `undefined` for the
     * default. A throw, no answer within 2 seconds, or a folder outside the project and site
     * root raises one notice naming the plugin and falls back to the default. With several
     * such plugins the first in load order wins. Stops when disposed or the plugin is turned off. Rejects
     * `plugin/undeclared-contribution` without the manifest flag.
     *
     * @example
     * ```ts
     * api.vault.onImageDestination(({ siteRoot }) =>
     *   siteRoot ? { folder: `images/${new Date().getFullYear()}`, base: 'site' } : undefined
     * )
     * ```
     */
    onImageDestination(handler: ImageDestinationHandler): Disposable
    /**
     * Saves a non-image file beside the open document for a link (Story 13.4). The file goes in
     * the project's `veneer:attachment-folder`, else its image folder, else the document's own
     * folder, created if missing, and never overwrites (a clash gets `-2`, `-3`). `name` is the
     * file's own name, made filesystem-safe; the bytes are not inspected, at most
     * `MAX_ATTACHMENT_BYTES`. `link` is relative to the document and is wrapped in `<...>` when
     * the path has a space, so it stays one valid link; `label` is the file name with `\`, `[`,
     * and `]` escaped. On the untitled page the kernel first creates its file. On failure the
     * kernel raises one notice; the promise rejects, carrying `pluginId`, with `vault/too-large`,
     * `vault/bad-image-folder`, `vault/write-failed`, `vault/read-only`,
     * `vault/unknown-document`, `editor/unavailable`, or `plugin/unavailable`.
     *
     * @example
     * ```ts
     * const { link, label } = await api.vault.saveAttachment(pdfBytes, 'Notes 2026.pdf')
     * api.editor.edit({ from: 0, to: 0, text: `[${label}](${link})` })
     * ```
     */
    saveAttachment(bytes: Uint8Array, name: string): Promise<SavedAttachment>
    /**
     * The open scope's documents and folders (FR-10, AD-14), read fresh from disk: every
     * markdown file (`.md`, `.markdown`) and every folder holding one (or a Docusaurus `_category_.json` or `_category_.yml`), dot-entries and
     * symlinks skipped, at most `MAX_VIEW_ITEMS` entries. A loose file's scope lists only that
     * file; with nothing open the list is empty. File contents are never read. Rejects, carrying
     * `pluginId`, with `vault/read-failed` or `plugin/unavailable`. With no `options` the list is
     * markdown, images, and Word files, as before. `options.extensions` (0.76.0) lists exactly
     * markdown, images, plugin-declared documents, and files of those extensions (Word files only
     * when `docx` is named); `options.all` lists every file.
     *
     * @example
     * ```ts
     * const files = (await api.vault.list()).filter((e) => e.kind === 'file')
     * console.log(files.map((f) => f.path))
     * const withCsv = await api.vault.list({ extensions: ['csv'] })
     * ```
     */
    list(options?: VaultListOptions): Promise<VaultEntry[]>
    /**
     * Creates a markdown document at `path` (an API path in the open project) holding `text`
     * (default empty) and emits `vault:created` (FR-10). Never replaces a file. Rejects,
     * carrying `pluginId`, with `vault/exists` (the name is taken), `vault/out-of-scope` (not
     * in a project, outside it, not `.md`/`.markdown`, or a name starting with a dot),
     * `vault/write-failed` (say, the folder is missing), or `plugin/unavailable`. For the vault
     * codes the kernel has already shown "Couldn't create <name>: <reason>.", and a handler
     * that lets the rejection through is not failed for it.
     *
     * @example
     * ```ts
     * await api.vault.create('notes/ideas.md', '# Ideas\n')
     * ```
     */
    create(path: string, text?: string): Promise<void>
    /**
     * Creates one folder (its parent must exist); same rules and errors as `create`.
     * @example
     * ```ts
     * await api.vault.createFolder('notes/archive')
     * ```
     */
    createFolder(path: string): Promise<void>
    /**
     * Renames or moves a document, an image, or a folder (a move is a rename into another
     * folder) and resolves once everything that follows is done (FR-10, AD-8, AD-17): the open
     * document, if moved, stays on the page with its undo and caret; every document whose
     * relative markdown links, image embeds, or reference definitions point into the old path
     * is rewritten through `vault.process` (only the destination's path changes, one undo
     * step in an open one), and a moved document's own relative links are re-pointed; then
     * every rename participant runs;
     * then "Updated links in N documents." shows when N > 0, and `vault:renamed` is emitted. A
     * document that fails to update gets its own notice; the move stands. Rejects, carrying
     * `pluginId`, with `vault/exists`, `vault/out-of-scope` (outside the project, the root, a
     * folder into itself, or a file changing kind), `vault/read-failed`, `vault/rename-failed`,
     * or `plugin/unavailable`; on a rejection nothing moved, and for the vault codes the
     * kernel has already shown its notice.
     *
     * @example
     * ```ts
     * await api.vault.rename('notes/ideas.md', 'notes/archive/ideas.md')
     * ```
     */
    rename(from: string, to: string): Promise<void>
    /**
     * Copies one document or image to a new path in the project (Story 13.5). The copy keeps
     * the file's kind (a document stays `.md`, an image an image) and nothing is ever
     * overwritten; no link anywhere changes, so a plugin that wants a link to point at the copy
     * edits the link itself. Folders can't be copied. The open document's unsaved edits are saved
     * first. Emits `vault:created` for the copy. Rejects, carrying `pluginId`, with
     * `vault/exists`, `vault/out-of-scope`, `vault/read-failed`, `vault/write-failed`, or
     * `plugin/unavailable`; for the vault codes the kernel has already shown its notice.
     *
     * @example
     * ```ts
     * await api.vault.copy('notes/cover.png', 'archive/cover.png')
     * ```
     */
    copy(from: string, to: string): Promise<void>
    /**
     * Moves a document, an image, or a folder (whole) to the OS trash; never a permanent delete
     * (FR-10). The open document's pending edits are saved first; if it was trashed, or sat in
     * a trashed folder, the page becomes the untitled page. Emits `vault:trashed`. Rejects,
     * carrying `pluginId`, with `vault/read-failed`, `vault/write-failed` (the trash refused it),
     * `vault/out-of-scope`, or `plugin/unavailable`; for the vault codes the kernel has already
     * shown its notice.
     *
     * @example
     * ```ts
     * await api.vault.trash('notes/old-draft.md')
     * ```
     */
    trash(path: string): Promise<void>
    /**
     * Registers a rename participant (see `RenameParticipant`): called once per rename or move,
     * after the kernel's own link rewrite, before `vault:renamed`. A throw fails the plugin the
     * usual way; the rename stands.
     *
     * Returns a Disposable. The kernel disposes it when the plugin unloads or is turned off; dispose it earlier to stop.
     *
     * @example
     * ```ts
     * api.vault.onRename(async (rename) => {
     *   await rewriteMyLinks(rename.from, rename.to)
     * })
     * ```
     */
    onRename(participant: RenameParticipant): Disposable
    /**
     * Searches the open scope's markdown documents for `query` (FR-59, Story 2.10), the way find
     * matches (see `findInText`): a project's documents by `vault.list`'s walk rules, a loose
     * file only itself, nothing with nothing open. The open document's pending edits are saved
     * first, so its offsets match the editor. Files are read fresh off main's thread; nothing is
     * indexed or kept. Files that aren't UTF-8 (or UTF-16 with a BOM) or are over 8 MB are
     * skipped. Resolves to the documents with hits, in path order, at most
     * `MAX_SEARCH_MATCHES` hits in all; an empty query resolves to none without searching.
     * Rejects, carrying `pluginId`, with `vault/superseded` when a newer search started before
     * this one finished (drop it), `vault/out-of-scope` for a query over `MAX_SEARCH_QUERY`
     * characters, or `plugin/unavailable`. With `options.folder`, only documents inside that
     * project folder are searched (the cap of `MAX_SEARCH_MATCHES` then counts only its hits);
     * a folder outside the project or that is not a folder rejects `vault/out-of-scope` or
     * `vault/read-failed`.
     *
     * @example
     * ```ts
     * const results = await api.vault.search('stormy night')
     * for (const file of results) console.log(file.path, file.matches.length)
     * ```
     */
    search(query: string, options?: VaultSearchOptions): Promise<SearchFileResult[]>
    /**
     * Asks the project index which documents match, by frontmatter, tag, or links (Story 9.27,
     * AD-17), without reading any file: a compendium listing every character costs the same in a
     * series as in a short book. Every given condition must hold; see `VaultQuery`. `linksTo` matches one exact path, while `backlinks` also accepts a folder. Resolves to
     * the documents sorted by path, at most `limit` (default 200, never more than
     * `MAX_QUERY_RESULTS`), with `truncated` set when more matched. The open document's pending
     * edits are not in the index until they are saved (call `saveNow` first); a document saved
     * just before the query is already included. In a loose file, only the open file can match.
     * Only relative markdown links and images are tracked; wikilinks and other link styles are
     * not (yet). Frontmatter is cut by `splitFrontmatter`, so a block over
     * `FRONTMATTER_MAX_LINES` lines is body text. Rejects, carrying `pluginId`, with
     * `vault/out-of-scope` for a malformed or oversized query, or `plugin/unavailable`.
     *
     * @example
     * ```ts
     * const { results } = await api.vault.query({ frontmatter: { type: 'character' }, tag: 'lead' })
     * for (const character of results) console.log(character.path, character.frontmatter.name)
     * ```
     */
    query(query: VaultQuery): Promise<VaultQueryResult>
    /**
     * The documents whose relative links point at `path`, sorted by path (Story 9.27): what
     * links to this chapter, this character. A folder path matches links into it. Only relative
     * markdown links and images are tracked; wikilinks and other link styles are not (yet).
     * Resolves to `[]` in a loose file. Rejects `vault/out-of-scope` for a bad path, or
     * `plugin/unavailable`.
     *
     * @example
     * ```ts
     * const linkers = await api.vault.backlinks('chapters/one.md')
     * console.log(`${linkers.length} documents link to chapter one`)
     * ```
     */
    backlinks(path: string): Promise<string[]>
    /**
     * The names in a project folder (files and folders; `''` is the root) in the project's own
     * order (Epic 46): the names the writer ordered by hand first, in that order, then the rest
     * by name with numbers compared as numbers. It is the same order the Files panel shows, so a
     * plugin that lists chapters or scenes never keeps a second one. Resolves to by-name order in
     * a loose file. Rejects `vault/out-of-scope` for a bad path, or `plugin/unavailable`.
     *
     * @example
     * ```ts
     * const names = await api.vault.order('Manuscript')
     * console.log(`The first chapter is ${names[0]}`)
     * ```
     */
    order(folder: string): Promise<string[]>
    /**
     * Saves the project's order for a folder (Epic 46): `names` are the files and folders to rank
     * first, in order; names left out follow by name, and an empty list clears the manual order.
     * It is kept in `.veneer/order.json`, which syncs and goes into history with the manuscript,
     * and follows renames, moves, and trashing. Emits `vault:order-changed`. Rejects
     * `vault/no-project` in a loose file, `vault/out-of-scope` for a bad path, or
     * `plugin/unavailable`.
     *
     * @example
     * ```ts
     * await api.vault.setOrder('Manuscript', ['The Crossing', 'The Harbor'])
     * ```
     */
    setOrder(folder: string, names: string[]): Promise<void>
    /**
     * Every folder's saved manual order, as a map from folder path (`''` for the root) to the
     * names the writer ranked (Epic 46). Folders with no manual order are missing. Panels that
     * show the order use this and `vault:order-changed`; a plugin that only lists a folder uses
     * `order`. Resolves to `{}` in a loose file.
     *
     * @example
     * ```ts
     * const orders = await api.vault.orders()
     * const hasManualOrder = (orders['Manuscript'] ?? []).length > 0
     * ```
     */
    orders(): Promise<Record<string, string[]>>
  }
  /** The project and open document, and opening another (FR-10, AD-14). */
  readonly workspace: WorkspaceApi
  /** This plugin's declared palette providers (`contributes.paletteProviders`, FR-9). */
  readonly palette: PaletteApi
  readonly resources: ResourcesApi
  /** This plugin's declared settings (`contributes.settings`, FR-44). */
  readonly settings: SettingsApi
  /** This plugin's declared side-panel surfaces (`contributes.surfaces`, FR-7). */
  readonly surfaces: SurfacesApi
  /** The writer's models, for plugins that declare a provider tool (FR-34, AD-11). */
  readonly providers: ProvidersApi
  /** Whether the writer has AI features on, and changes to it (Epic 12). */
  readonly ai: AiApi
  /**
   * The project chat panel (Epic 33): open it, optionally with a skill loaded, and hear when a
   * session ends. A plugin cannot read the conversation or send turns; the writer is always the
   * one who sends. Added in 0.59.0.
   *
   * @example
   * ```ts
   * api.commands.handle('my-plugin:interview', () => api.chat.open({ skill: 'my-plugin:interview' }))
   * ```
   */
  readonly chat: ChatApi
  /**
   * What is installed, read-only (Epic 35): summaries and validated manifests of every plugin and
   * theme, never code or files. Added in 0.60.0.
   *
   * @example
   * ```ts
   * const names = (await api.plugins.list()).map((plugin) => plugin.name)
   * ```
   */
  readonly plugins: PluginsApi
  /**
   * Speech to text on this Mac (Epic 50): the kernel draws the listening state, asks for the model
   * and the microphone, and hands the plugin only the words. The manifest must declare `speech`.
   * Added in 0.67.0.
   *
   * @example
   * ```ts
   * const heard = await api.speech.listen()
   * if (heard !== null) console.log(heard.text)
   * ```
   */
  readonly speech: SpeechApi
  /**
   * Run programs the writer has installed (Epic 51), with no shell, inside the project folder. The
   * manifest must declare each program in `programs`. Added in 0.68.0.
   *
   * @example
   * ```ts
   * const { found } = await api.programs.available('git')
   * if (found) console.log((await api.programs.run('git', ['status', '--short'])).stdout)
   * ```
   */
  readonly programs: ProgramsApi
  /**
   * Join a project's documents into one text in the order the Files panel shows, and write that
   * text as a Word file (Epic 54). The compile every book plugin shares: Fiction's Export
   * Manuscript, Nonfiction, and Pandoc Export all join the same way. Added in 0.71.0.
   *
   * @example
   * ```ts
   * const { markdown, parts } = await api.compile.join({ folders: ['Chapters'], headings: 'none' })
   * console.log(`${parts.length} chapters, ${markdown.length} characters`)
   * ```
   */
  readonly compile: CompileApi
  /**
   * YAML for plugins that cannot import this module's `parseYaml` and `stringifyYaml`: the same
   * functions. Added in 0.68.0.
   *
   * @example
   * ```ts
   * const data = api.yaml.parse('tags: [a, b]\n')
   * ```
   */
  readonly yaml: YamlApi
  /**
   * Markdown to safe HTML for plugins that cannot import this module's `renderMarkdownHtml`: the
   * same function. Added in 0.74.0.
   *
   * @example
   * ```ts
   * const html = api.markdown.renderHtml('Hello *there*')
   * ```
   */
  readonly markdown: MarkdownApi
  /** The network, behind the writer's first-time consent (FR-51, AD-6). */
  readonly net: NetApi
  /** Secret storage scoped to this plugin (Story 9.8, AD-11). */
  readonly secrets: SecretsApi
  /** Sign in to a service through the browser; the tokens stay in main (0.78.0, AD-11). */
  readonly oauth: OAuthApi
  /** Open a website the manifest declares in a window of its own, on a login Veneer keeps (0.82.0). */
  readonly web: WebApi
  /** Draw things to pictures in main, such as a markdown table (0.82.0). */
  readonly render: RenderApi
  /** Add a block to selection-box and chat calls, reading only the files you declared (0.84.0). */
  readonly context: ContextApi
  /** Read-only folders the writer grants this plugin, outside the project (Story 27.1). */
  readonly sources: SourcesApi
  /** Hand a widget's card its rows, refresh it, and tell the writer something changed (Epic 90, 0.88.0). */
  readonly widgets: WidgetsApi
  /** The writer's list of projects, and summaries of them across projects (Epic 94, 0.91.0). */
  readonly projects: ProjectsApi
  /** Saving a produced file where the writer chooses (Story 9.8). */
  readonly export: ExportApi
  /** The system clipboard, read and written through the app (Story 11.2, AD-6). */
  readonly clipboard: ClipboardApi
  /** Short sounds the plugin bundles (Story 28.2). */
  readonly sound: SoundApi
  /** Save points and history for the open project, kept as plain git (Story 9.13, AD-20). */
  readonly history: HistoryApi
  /** Structured data kept in the open project, per plugin (Story 9.26). */
  readonly projectData: ProjectDataApi
  /** The plugin's own folder under `.veneer/`, with nested JSON files (Epic 122, 0.103.0). */
  readonly projectFolder: ProjectFolderApi
  /** A plugin's saved reports, a history per document, kept in the open project (Epic 104, 0.94.0). */
  readonly reports: ReportsApi
  /** The edits the writer kept to AI text in a voice, read-only (Epic 112, 0.97.0). */
  readonly voiceEdits: VoiceEditsApi
  /** A document's kept copies from the last seven days, read only (Epic 128, 0.109.0). */
  readonly snapshots: SnapshotsApi
  /**
   * Tells the writer that a long job finished or failed, in a notice the kernel draws and
   * names after this plugin (Story 9.20, AD-21). One plain sentence, no modal, no focus taken,
   * and at most `NOTICE_LIMIT_PER_MINUTE` a minute: the rest are dropped. It needs no
   * permission beyond the plugin being on, and does nothing while it is off.
   *
   * `action` adds one button that opens one of this plugin's declared surfaces. An empty or
   * longer-than-`MAX_NOTICE_MESSAGE` message, a multi-line one, or a bad action throws
   * `plugin/bad-notice`; an undeclared surface throws `plugin/undeclared-contribution`.
   *
   * @example
   * ```ts
   * api.notify({
   *   message: 'The manuscript export finished.',
   *   action: { label: 'Show', surface: 'my-plugin:exports' }
   * })
   * ```
   */
  notify(notice: PluginNoticeRequest): void
}

/** What a plugin asks the kernel to show with `api.notify` (Story 9.20). */
export interface PluginNoticeRequest {
  /** One plain sentence: up to `MAX_NOTICE_MESSAGE` characters, on one line. */
  message: string
  /** A button that opens one of the plugin's declared surfaces. */
  action?: {
    /** Up to `MAX_NOTICE_ACTION_LABEL` characters. */
    label: string
    /** The ID of a surface the plugin's manifest declares. */
    surface: string
  }
}

/** One message of a model request. */
export interface PluginMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

/** The jobs the writer can give a model to: writing, quick small jobs, and building skills and plugins. */
export type ProviderRole = 'writing' | 'quick' | 'building'

/**
 * What a plugin asks the writer's model (FR-34). The provider is the writer's default, or the one
 * the writer set for the request's `role` in Settings (Epic 21); a plugin never names a provider.
 */
export interface PluginCompletion {
  messages: PluginMessage[]
  /**
   * What the request is for. The writer may give each role its own model, so a quick job can use
   * a cheap one; a role the writer left alone uses the default. Leave it out for the default.
   */
  role?: ProviderRole
}

/** Options for `api.chat.open` (Epic 33). Added in 0.59.0. */
export interface ChatOpenOptions {
  /**
   * The skill to load into a new session: one this plugin bundles (`<pluginId>:<name>`) or one of
   * the writer's own (`skill.user:<name>`, `skill.project:<name>`). Another plugin's skill is
   * refused with `chat/skill-not-allowed`. A skill that is not interactive still loads; the chat
   * is where it runs. Added in 0.59.0.
   *
   * @example
   * await api.chat.open({ skill: 'my-plugin:interview' })
   */
  skill?: string
  /**
   * Text placed in the message box for the writer to read and send; nothing is sent until they
   * do. At most 2000 characters. Added in 0.59.0.
   *
   * @example
   * await api.chat.open({ prompt: 'Help me outline this chapter.' })
   */
  prompt?: string
}

/** What `api.chat.onSessionEnded` hears (Epic 33). Added in 0.59.0. */
export interface ChatSessionEndedEvent {
  /**
   * Whether the chat was saved as markdown (true) or deleted (false). Added in 0.59.0.
   *
   * @example
   * api.chat.onSessionEnded((event) => console.log(event.saved ? 'Saved' : 'Not saved'))
   */
  saved: boolean
  /**
   * The saved document's API path, when `saved` is true. Added in 0.59.0.
   *
   * @example
   * api.chat.onSessionEnded((event) => {
   *   if (event.path !== undefined) console.log(`Transcript at ${event.path}`)
   * })
   */
  path?: string
}

/** Whether an installed package is a plugin or only a theme (Epic 35). Added in 0.60.0. */
export type PluginKind = 'plugin' | 'theme'

/** Where a plugin comes from: shipped as a core feature, shipped with Veneer, or installed. Added in 0.60.0. */
export type PluginTier = 'core' | 'built-in' | 'installed'

/** A read-only summary of one plugin or theme the app knows about (Epic 35). Added in 0.60.0. */
export interface PluginSummary {
  /** Lowercase-hyphen ID. */
  id: string
  name: string
  version: string
  /** The manifest's one-line description, or an empty string. */
  description: string
  /** `theme` for a package that contributes only themes and colors, else `plugin`. */
  kind: PluginKind
  tier: PluginTier
  /** False while the writer has switched it off or it failed to load. */
  enabled: boolean
  /** How many of each contribution kind it declares (`commands: 3`); kinds with none are left out. */
  contributions: Record<string, number>
}

/** What is installed, read-only (Epic 35). Added in 0.60.0. */
export interface PluginsApi {
  /**
   * Lists every plugin and theme the app knows about, core and built-in ones included, with
   * counts of what each contributes. It holds no code and no files. Added in 0.60.0.
   *
   * @example
   * ```ts
   * const plugins = await api.plugins.list()
   * const taken = plugins.some((plugin) => plugin.id === 'my-plugin')
   * ```
   */
  list(): Promise<PluginSummary[]>
  /**
   * The validated manifest of one plugin or theme, for copying a real pattern or checking what
   * commands exist. Rejects `plugin/unknown-plugin` for an ID nothing has. Added in 0.60.0.
   *
   * @example
   * ```ts
   * const manifest = await api.plugins.manifest('word-count')
   * console.log(manifest.contributes.commands?.length)
   * ```
   */
  manifest(id: string): Promise<PluginManifest>
}

/** Whether speech can run now (see `SpeechApi.status`). Added in 0.67.0. */
export type SpeechStatus = 'ready' | 'needs-model' | 'unavailable'

/** Options for `api.speech.listen`. Added in 0.67.0. */
export interface SpeechListenOptions {
  /** Aborting stops listening and resolves `listen` with `null`. */
  signal?: AbortSignal
}

/** What the writer said. Added in 0.67.0. */
export interface SpeechResult {
  /** The words, trimmed. Empty when the kernel heard nothing it could make into words. */
  text: string
}

/** Speech to text (Epic 50). The plugin never sees audio, the model, or the device. Added in 0.67.0. */
export interface SpeechApi {
  /**
   * Whether speech can run now: `ready`, `needs-model` (the first `listen` downloads the model
   * after asking the writer), or `unavailable` (no speech build for this computer). Rejects
   * `plugin/undeclared-contribution` when the manifest has no `speech`. Added in 0.67.0.
   *
   * @example
   * ```ts
   * const status = await api.speech.status()
   * if (status === 'unavailable') api.notify({ message: 'Speech is not available on this computer.' })
   * ```
   */
  status(): Promise<SpeechStatus>
  /**
   * Listens once. The kernel asks for the model and the microphone if needed, draws the listening
   * chip, and resolves with the words when the writer finishes, or `null` when the writer (or
   * `options.signal`) cancels. Rejects with a code from `SPEECH_ERROR`. Added in 0.67.0.
   *
   * @example
   * ```ts
   * const heard = await api.speech.listen()
   * if (heard !== null && heard.text !== '') await api.editor.edit({ from: 0, to: 0, text: heard.text })
   * ```
   */
  listen(options?: SpeechListenOptions): Promise<SpeechResult | null>
  /**
   * Reads the open document aloud from the writer's caret to the end, or only the selection. The
   * kernel draws the highlight and the small player, speaks with the writer's reading voice, and
   * follows edits as they type. The plugin gets a handle and a status, never the audio or the
   * sentences. A reading voice that sends text to another service asks the writer first (FR-18);
   * the plugin cannot skip that question, and a "no" resolves `null`. Resolves `null` too when
   * there was nothing to read, so `null` means only that nothing is being read. Starting a read stops one already under way. Needs the manifest's
   * `speech.reads`; otherwise rejects `plugin/undeclared-contribution`. Added in 0.79.0.
   *
   * @example
   * ```ts
   * const read = await api.speech.read({ from: 'caret' })
   * if (read === null) api.notify({ message: 'Nothing is being read.' })
   * ```
   */
  read(options: SpeechReadOptions): Promise<SpeechReadHandle | null>
  /**
   * Whether a read is under way, paused, or none, and its speed. It answers for any read in the
   * window, including one the writer started another way. Needs the manifest's `speech.reads`.
   * Added in 0.79.0.
   *
   * @example
   * ```ts
   * const status = await api.speech.readStatus()
   * if (status.state === 'idle') await api.speech.read({ from: 'caret' })
   * ```
   */
  readStatus(): Promise<SpeechReadStatus>
  /**
   * Calls `handler` whenever the read changes between idle, reading, and paused, or its speed
   * changes. Dispose it to stop. Needs the manifest's `speech.reads`. Added in 0.79.0.
   *
   * @example
   * ```ts
   * api.speech.onReadChanged((status) => {
   *   if (status.state === 'idle') api.notify({ message: 'Finished reading.' })
   * })
   * ```
   */
  onReadChanged(handler: (status: SpeechReadStatus) => void): Disposable
  /**
   * The words the writer taught the read-aloud voice in the open project, each with what it
   * sounds like in plain spelling: `{ siobhan: 'shi vawn' }`. Keys are lowercase. Empty when no
   * folder is open. The list lives in the project's `.veneer/pronunciations.json`. Needs the
   * manifest's `speech.reads`. Added in 0.89.0.
   *
   * @example
   * ```ts
   * const taught = await api.speech.pronunciations()
   * const known = 'siobhan' in taught
   * ```
   */
  pronunciations(): Promise<Record<string, string>>
  /**
   * Teaches the voice how to say `word` in the open project: `soundsLike` is plain spelling such
   * as `shi vawn`, which the voice looks up word by word. Pass `null` to take the word off the
   * list. The next read picks it up; a read under way is not changed. Rejects `speech/bad-word`
   * when `word` is not a single word of letters (and inner apostrophes) up to 40 characters, or
   * `soundsLike` is not plain words up to 60 characters, and `project/no-project` when no folder
   * is open. Needs the manifest's `speech.reads`. Added in 0.89.0.
   *
   * @example
   * ```ts
   * await api.speech.setPronunciation('Siobhan', 'shi vawn')
   * await api.speech.setPronunciation('Nguyen', null)
   * ```
   */
  setPronunciation(word: string, soundsLike: string | null): Promise<void>
  /**
   * Says a short phrase (at most 100 characters) once with the writer's current reading voice, so
   * a form can offer a Play button. It does nothing while a read is under way. Needs the
   * manifest's `speech.reads`. Added in 0.89.0.
   *
   * @example
   * ```ts
   * await api.speech.sayOnce('shi vawn')
   * ```
   */
  sayOnce(text: string): Promise<void>
}

/** What `api.speech.read` reads. Added in 0.79.0. */
export interface SpeechReadOptions {
  /** `caret`: from the sentence at the caret to the end of the document. `selection`: only the selection. */
  from: 'caret' | 'selection'
  /**
   * Stretches of the document the reader leaves out, as `{ from, to }` offsets into
   * `api.editor.getText()`: up to 5,000, sorted or not, overlapping ones allowed. A sentence wholly
   * inside a range is not read; a range inside a sentence is cut from what is spoken, and the
   * highlight still covers the sentence. The kernel moves the ranges through edits the writer makes
   * while the read runs. A bad list rejects with `SPEECH_ERROR.badSkip`. Added in 0.86.0.
   *
   * @example
   * ```ts
   * const text = api.editor.getText() ?? ''
   * const cue = text.indexOf('> VISUAL:')
   * await api.speech.read({ from: 'caret', skip: [{ from: cue, to: text.indexOf('\n', cue) }] })
   * ```
   */
  skip?: { from: number; to: number }[]
}

/** The most ranges `SpeechReadOptions.skip` takes. Added in 0.86.0. */
export const MAX_READ_SKIPS = 5000

/** Where a read is (`api.speech.readStatus`). Added in 0.79.0. */
export interface SpeechReadStatus {
  /** `idle` (no read), `reading`, or `paused`. */
  state: 'idle' | 'reading' | 'paused'
  /** The playback speed, 1 being normal. */
  speed: number
}

/**
 * Controls the read `api.speech.read` started. Once that read has ended, or another read has taken
 * its place, every method does nothing. Added in 0.79.0.
 *
 * @example
 * ```ts
 * const read = await api.speech.read({ from: 'selection' })
 * read?.setSpeed(1.25)
 * ```
 */
export interface SpeechReadHandle {
  /** Ends the read. */
  stop(): void
  /** Pauses where it is. */
  pause(): void
  /** Carries on after a pause. */
  resume(): void
  /** Goes back one sentence. */
  back(): void
  /** Skips to the next sentence. */
  forward(): void
  /** Sets the playback speed (0.5 to 2; the kernel keeps it in range). */
  setSpeed(speed: number): void
  /** Resolves when this read ends, by finishing, `stop`, or being replaced. Never rejects. */
  readonly ended: Promise<void>
}

/** Error codes `api.speech` rejects with (Epic 50). Added in 0.67.0. */
export const SPEECH_ERROR = {
  /** Another listening session is open in this window. */
  busy: 'speech/busy',
  /** The writer or the system did not allow the microphone. */
  permissionDenied: 'speech/permission-denied',
  /** No input device was found. */
  noMicrophone: 'speech/no-microphone',
  /** The model is not downloaded and the writer chose not to download it. */
  modelMissing: 'speech/model-missing',
  /** The model failed while turning the audio into text. */
  failed: 'speech/failed',
  /** Speech has no build for this computer. */
  unavailable: 'speech/unavailable',
  /** `SpeechReadOptions.skip` is not a list of at most 5,000 `{ from, to }` ranges with whole, ordered offsets. Added in 0.86.0. */
  badSkip: 'speech/bad-skip',
  /** A pronunciation's word or sounds-like text is not plain words, or a phrase to say is empty or over 100 characters. Added in 0.89.0. */
  badWord: 'speech/bad-word'
} as const

/** Whether a declared program is installed (see `ProgramsApi.available`). Added in 0.68.0. */
export interface ProgramAvailability {
  /** True when the program was found on this Mac. */
  found: boolean
  /** Where it was found. */
  path?: string
  /** The first line of `<name> --version`, when it printed one. */
  version?: string
}

/** Markdown to HTML (`api.markdown`). Added in 0.74.0. */
export interface MarkdownApi {
  /**
   * Renders markdown to HTML, the same as `renderMarkdownHtml`: raw HTML in the text is escaped
   * and a link or image with a script-like address is dropped to its text.
   *
   * @example
   * ```ts
   * const html = api.markdown.renderHtml('# Issue 4\n\n- one\n- two\n')
   * ```
   */
  renderHtml(markdown: string, options?: RenderMarkdownHtmlOptions): string
}

/** YAML reading and writing (`api.yaml`). Added in 0.68.0. */
export interface YamlApi {
  /**
   * Parses YAML text to plain values, the same as `parseYaml`. Bad YAML rejects `yaml/invalid`
   * with the line in the message.
   *
   * @example
   * ```ts
   * const config = api.yaml.parse('title: Blog\n') as { title: string }
   * ```
   */
  parse(text: string): unknown
  /**
   * Writes a plain value as YAML text, the same as `stringifyYaml`.
   *
   * @example
   * ```ts
   * const text = api.yaml.stringify({ tags: ['a', 'b'] })
   * ```
   */
  stringify(value: unknown): string
}

/** Options for `api.programs.run`. Added in 0.68.0. */
export interface ProgramRunOptions {
  /** A folder inside the project, relative to the project root. Default: the project root. */
  cwd?: string
  /** Text written to the program's standard input. */
  input?: string
  /** How long it may run, in milliseconds. Default 30,000; at most 120,000. */
  timeoutMs?: number
  /** Aborting stops the program and rejects `program/failed`. */
  signal?: AbortSignal
}

/** What a program printed and how it ended. Added in 0.68.0. */
export interface ProgramResult {
  /** The exit code (a non-zero code resolves; it does not reject). */
  code: number
  /** Standard output, as UTF-8 text. */
  stdout: string
  /** Standard error, as UTF-8 text. */
  stderr: string
}

/** Programs the writer has installed (Epic 51). Added in 0.68.0. */
export interface ProgramsApi {
  /**
   * Whether a declared program is installed, where, and its version. Rejects
   * `plugin/undeclared-contribution` when the manifest does not declare it. Added in 0.68.0.
   *
   * @example
   * ```ts
   * const git = await api.programs.available('git')
   * if (!git.found) api.notify({ message: 'Git is not installed.' })
   * ```
   */
  available(name: string): Promise<ProgramAvailability>
  /**
   * Runs a declared program with `args` (no shell) in the project folder and resolves with its
   * exit code and output. Rejects with a code from `PROGRAM_ERROR`, or
   * `plugin/undeclared-contribution` when the manifest does not declare it. Added in 0.68.0.
   *
   * @example
   * ```ts
   * const result = await api.programs.run('git', ['rev-parse', '--abbrev-ref', 'HEAD'])
   * console.log(result.code === 0 ? result.stdout.trim() : result.stderr)
   * ```
   */
  run(name: string, args: string[], options?: ProgramRunOptions): Promise<ProgramResult>
}

/** `api.compile`: the shared join-in-order compile and the Word writer. Added in 0.71.0. */
export interface CompileApi {
  /**
   * Reads the documents of `folders` (each in Files-panel order, so a manual order counts) and
   * `files`, and joins them into one markdown text. Rejects `compile/bad-options` with nothing
   * to join or over `MAX_COMPILE_DOCUMENTS`, and `vault/read-failed` for a file it cannot read.
   *
   * @example
   * ```ts
   * const book = await api.compile.join({ folders: ['Manuscript'], separator: '* * *' })
   * console.log(book.parts.map((p) => p.title))
   * ```
   */
  join(options: CompileJoinOptions): Promise<CompileJoinResult>
  /**
   * The bytes of a simple Word document for `markdown` (see `markdownToDocx`), ready for
   * `api.export.saveAs`.
   *
   * @example
   * ```ts
   * const bytes = api.compile.toDocx('# One\n\nHello.\n', { title: 'My Book' })
   * await api.export.saveAs({ suggestedName: 'My Book.docx', data: bytes })
   * ```
   */
  toDocx(markdown: string, options?: CompileDocxOptions): Uint8Array
}

/** Error codes `api.programs` rejects with (Epic 51). Added in 0.68.0. */
export const PROGRAM_ERROR = {
  /** The program is not installed on this Mac. */
  notFound: 'program/not-found',
  /** It ran longer than `timeoutMs` and was stopped. */
  timedOut: 'program/timed-out',
  /** Its output was over 8 MiB. */
  tooLarge: 'program/too-large',
  /** `cwd` is outside the project folder. */
  outOfScope: 'program/out-of-scope',
  /** It could not be started, or the call was aborted. */
  failed: 'program/failed',
  /** There is no project folder open to run it in. */
  noProject: 'program/no-project'
} as const

/** The project chat (Epic 33). Added in 0.59.0. */
export interface ChatApi {
  /**
   * Opens the chat panel. With a `skill` it always starts a new chat with that skill loaded and
   * leaves the chat that was open in the writer's list of past chats (Epic 96.4). Rejects `plugin/unavailable` while AI features are off. Added in 0.59.0.
   *
   * @example
   * ```ts
   * await api.chat.open({ skill: 'my-plugin:interview', prompt: 'Start with my main character.' })
   * ```
   */
  open(options?: ChatOpenOptions): Promise<void>
  /**
   * Calls `handler` when a chat is saved as markdown or deleted. It carries no text from the
   * conversation. The subscription ends when you dispose it or the plugin unloads. Added in 0.59.0.
   *
   * @example
   * ```ts
   * const subscription = api.chat.onSessionEnded((event) => console.log(event.saved))
   * subscription.dispose()
   * ```
   */
  onSessionEnded(handler: (event: ChatSessionEndedEvent) => void): Disposable
}

/** Chat error codes a plugin can see from `api.chat` (Epic 33). Added in 0.59.0. */
export const CHAT_ERROR = {
  /** `open` named a skill that is not this plugin's own or one of the writer's. */
  skillNotAllowed: 'chat/skill-not-allowed'
} as const

/** Whether AI features are on (Epic 12). */
export interface AiApi {
  /**
   * Whether AI features are on. While they are off the kernel already hides every contribution
   * the manifest marks `usesAI`; use this to leave AI rows out of data you hand the kernel, such
   * as a surface's items or palette items.
   * @example
   * ```ts
   * const rows: ViewItem[] = [{ id: 'plain', label: 'Plain row' }]
   * if (api.ai.enabled()) rows.push({ id: 'ask', label: 'Ask the model' })
   * ```
   */
  enabled(): boolean
  /**
   * Calls `listener` each time the writer turns AI features on or off, with the new state. The
   * subscription ends when you dispose it or the plugin unloads.
   * @example
   * ```ts
   * api.ai.onChanged((on) => console.log(on ? 'AI is on' : 'AI is off'))
   * ```
   */
  onChanged(listener: (enabled: boolean) => void): Disposable
  /**
   * Answers the model's calls to one of this plugin's declared `contributes.modelTools`. The
   * handler gets the arguments the model gave (checked against the declared parameters: strings
   * and numbers only) and returns plain text, at most `MAX_MODEL_TOOL_RESULT` characters (longer
   * is cut). A throw becomes a short error sentence for the model. Rejects
   * `plugin/undeclared-contribution` for an ID the manifest does not declare. The handler ends
   * when you dispose the subscription or the plugin unloads. Never called
   * while AI features are off or from a `/` tool run (Story 27.2). The writer's answer to "Let
   * the model use this tool?" also covers the network the handler needs (`api.net.fetch` asks no
   * separate question while it answers), but local addresses still need the writer's allowance.
   * @example
   * ```ts
   * api.ai.onModelTool('notes:find', async (args) => `Found nothing for ${String(args.query)}.`)
   * ```
   */
  onModelTool(id: string, handler: ModelToolHandler): Disposable
  /**
   * Adds this plugin's project-type context to a plain-words request in the selection box (Epic
   * 46.3, 0.64.0). The manifest names the type in `contributes.promptContext`; when the open
   * project is that type, or one that extends it, and the writer sends a request, the kernel
   * calls the handler with the open file's path and the selection and waits at most
   * `PROMPT_CONTEXT_TIMEOUT_MS` (no answer in time means none, and the request goes without it).
   * The handler returns the context as `text` and a list of `items` (what it holds and how many
   * words, which the box's context line counts and opens to), or `null` for none. Only one
   * plugin's context is used: the one whose type is nearest in the open type's chain, the first
   * enabled on a tie. Text tools get nothing new. Rejects `plugin/undeclared-contribution` when
   * the manifest has no `promptContext`. The subscription ends when you dispose it or the plugin unloads. Logs never hold the context text.
   * @example
   * ```ts
   * api.ai.onPromptContext(({ path }) => {
   *   if (!path.startsWith('Manuscript/')) return null
   *   return { text: 'The story is set in 1920s Paris.', items: [{ label: 'Setting', words: 6 }] }
   * })
   * ```
   */
  onPromptContext(handler: PromptContextHandler): Disposable
  /**
   * Marks words in each rewrite option the selection box offers (Story 60.3, 0.76.0), such as
   * typical AI phrasing. The manifest declares `contributes.rewriteMarks` (one per plugin, with a
   * `label`); when a rewrite finishes, the kernel calls the handler once per option with the
   * option's `text` and the writer's `original` selection, and waits at most
   * `PROMPT_CONTEXT_TIMEOUT_MS` for all of them (no answer in time means no marks). Return the
   * marks as offsets into `text`, each with a short `note` (at most `MAX_REWRITE_MARK_NOTE`
   * characters). The kernel draws a wavy underline, and only where the mark covers words the
   * rewrite added, so a phrase the writer already had is never flagged. It runs whether AI
   * features are on or off, and a mark only explains: nothing is rewritten for the writer. Rejects
   * `plugin/undeclared-contribution` when the manifest has no `rewriteMarks`. The subscription
   * ends when you dispose it or the plugin unloads. Logs never hold the text.
   * @example
   * ```ts
   * api.ai.onRewriteMarks(({ text }) => {
   *   const at = text.indexOf('delve')
   *   return at === -1 ? [] : [{ from: at, to: at + 5, note: 'Stock word' }]
   * })
   * ```
   */
  onRewriteMarks(handler: RewriteMarksHandler): Disposable
  /**
   * Says what a model tool will reach right now, for the writer's permission question: the card
   * asks "Let the model use <plugin>: <tool name>?" and adds "It would search <detail>." Keep it
   * a short phrase such as `your Obsidian vault and Joplin`; more than 120 characters or a line
   * break is cut. Call it in `onload` and again when the answer changes. Rejects
   * `plugin/undeclared-contribution` for an ID the manifest does not declare.
   * @example
   * ```ts
   * api.ai.describeModelTool('notes:find', 'your Obsidian vault')
   * ```
   */
  describeModelTool(id: string, detail: string): void
}

/** The most text one model-tool call may hand back to the model: 20 KB. */
export const MAX_MODEL_TOOL_RESULT = 20 * 1024
/** The most model-tool calls one ask may make. */
export const MAX_MODEL_TOOL_CALLS = 5

/**
 * `contributes.promptContext` (Epic 46.3, AD-5): the project type whose open projects get this
 * plugin's context in the selection box. `projectType` is a full type ID (`<pluginId>/<typeId>`),
 * which the open project's type must be or extend. Example:
 * `"promptContext": { "projectType": "fiction/novel" }`.
 */
export interface PromptContextContribution {
  projectType: string
}

/** What the kernel asks `onPromptContext`: the open file and the selection (null: a caret). */
export interface PromptContextRequest {
  path: string
  selection: { from: number; to: number; text: string } | null
}

/** One line of what a plugin's prompt context holds, for the context line to count and list. */
export interface PromptContextItem {
  label: string
  words: number
  /** A short note, such as "earliest synopses left out". */
  note?: string
}

/** A plugin's prompt context: text for the model, and the list of what it holds. */
export interface PromptContext {
  text: string
  items: PromptContextItem[]
}

/** Answers the kernel's ask for story context; `null` means none for this file. */
export type PromptContextHandler = (
  request: PromptContextRequest
) => PromptContext | null | Promise<PromptContext | null>

/** How long the kernel waits for a `PromptContextHandler` before sending without it (ms). */
export const PROMPT_CONTEXT_TIMEOUT_MS = 1500

/**
 * `contributes.rewriteMarks` (Story 60.3, AD-5): the plugin marks words in the selection box's
 * rewrite options. `label` names the mark in plain words (1 to 40 characters), for example
 * `"rewriteMarks": { "label": "Typical AI phrasing" }`. One per plugin.
 */
export interface RewriteMarksContribution {
  label: string
}

/** What the kernel asks `onRewriteMarks`: one option's text and the selected text it rewrites. */
export interface RewriteMarksRequest {
  text: string
  original: string
}

/** One marked stretch of an option: offsets into the option text, and why. */
export interface RewriteMark {
  from: number
  to: number
  note: string
}

/** Answers the kernel's ask for marks on one rewrite option. */
export type RewriteMarksHandler = (
  request: RewriteMarksRequest
) => RewriteMark[] | Promise<RewriteMark[]>

/**
 * `contributes.contextProviders` (Story 77.1, AD-5): the plugin adds a block of text to the
 * selection box's and the chat's model calls, such as a writing voice. `title` (1 to 24
 * characters) names the chip the writer sees; `description` (up to 200) shows in the install
 * warning and the chip's tooltip. `files` (up to 12) are the only files the provider can read
 * through `api.context.files`: a plain relative path (`voice.md`, `.content-tools/voice-profile.md`)
 * or one folder level with `*.md` (`.content-tools/voice-samples/*.md`), looked up in each folder
 * from the document's folder to the project root. No `..`, no leading `/`, no `**`. One provider
 * per plugin.
 */
export interface ContextProviderContribution {
  id: string
  title: string
  description: string
  files?: string[]
}

/** What the kernel asks a context provider. */
export interface ContextRequest {
  /** Where the call is made: the selection box or the chat. */
  kind: 'selection' | 'chat'
  /** The open document's project-relative path, or null with none open. */
  path: string | null
  /** What the writer picked on the chip (a `ContextChoice.id`); null for the default. */
  choice: string | null
}

/** The text a provider adds to a call. */
export interface ContextBlock {
  /** One line, up to 40 characters: what the chip shows. */
  label: string
  /** The text added as a system message; cut at 12,000 characters. */
  text: string
  /** A tooltip line, such as where the text came from. */
  detail?: string
  /**
   * An ID for what the block carries, such as a voice's ID. The kernel keeps it with edits the
   * writer makes to text written under this block (the Voice plugin's Improve this voice).
   */
  key?: string
}

/** One entry of the chip's menu. */
export interface ContextChoice {
  id: string
  label: string
  detail?: string
}

/** A file read for a provider; `path` and `folder` are project-relative. */
export interface ContextFile {
  path: string
  folder: string
  text: string
}

export interface ContextProvider {
  /** Returns the block for this request, or null to add nothing. Gets 3 seconds. */
  resolve(
    request: ContextRequest,
    signal: AbortSignal
  ): ContextBlock | null | Promise<ContextBlock | null>
  /** The entries of the chip's menu. */
  choices?(request: ContextRequest): ContextChoice[] | Promise<ContextChoice[]>
}

/** What `api.context.files` takes. */
export interface ContextFilesRequest {
  /** The open document's project-relative path. */
  path: string
  /** `'path'` (default): the document's folder up to the root. `'project'`: every folder (at most 50 files). */
  scope?: 'path' | 'project'
  /** Read only these of the declared names (a smaller read, such as just the voice files, not its samples). */
  names?: string[]
}

/**
 * Adds text to the selection box's and the chat's model calls (0.84.0). The manifest declares
 * `contributes.contextProviders`; the kernel asks the provider on every run, heads its block with
 * the plugin's name, shows a chip the writer can use to change it or turn it off, and puts the
 * block after the writer's rules (where the two disagree, the rules win).
 */
export interface ContextApi {
  /**
   * Attach the provider for a declared ID. Rejects `plugin/undeclared-contribution` for an
   * undeclared ID. The provider stops being asked when you dispose the returned subscription or
   * the plugin is unloaded.
   * @example
   * ```ts
   * api.context.provide('my-plugin:voice', {
   *   resolve: () => ({ label: 'Plain', text: 'Write in short, plain sentences.' })
   * })
   * ```
   */
  provide(id: string, provider: ContextProvider): Disposable
  /**
   * The files the provider declared, nearest folder first. Only declared names are read; a
   * subfolder's files only when the writer allowed that folder; each file up to 64 KB.
   * @example
   * ```ts
   * const found = await api.context.files('my-plugin:voice', { path: 'drafts/a/post.md' })
   * const nearest = found[0]?.text
   * ```
   */
  files(id: string, request: ContextFilesRequest): Promise<ContextFile[]>
}

/** Error codes for `api.voiceEdits` (Epic 112, 0.97.0). */
export const VOICE_EDITS_ERROR = {
  /** The manifest does not say `needs: ["voiceEdits"]`. */
  undeclared: 'voice-edits/undeclared',
  /** No project folder is open, so no edits are kept. */
  noProject: 'voice-edits/no-project',
  /** A voice id or option that is not allowed. */
  invalid: 'voice-edits/invalid'
} as const

/** The most edits one `api.voiceEdits.list` call returns. */
export const MAX_VOICE_EDITS_LIST = 500

/** One kept edit: what a model wrote in a voice, and what the writer left of it. */
export interface VoiceEdit {
  /** When the edit was kept, milliseconds since the epoch. */
  at: number
  /** The project-relative path of the page it was made on. */
  path: string
  /** The tool ID, or `chat`, that made the model's text. */
  source: string
  /** What the model wrote. */
  before: string
  /** What the writer left; empty when the writer took the text out. */
  after: string
}

/** What `api.voiceEdits.list` takes. */
export interface VoiceEditsListOptions {
  /** The most edits to return, newest first (default and ceiling `MAX_VOICE_EDITS_LIST`). */
  limit?: number
  /** Only edits kept after this time (milliseconds); for "how many are new since I last looked". */
  since?: number
}

/**
 * The edits the writer made to text a model wrote in one voice, kept in the open project
 * (Epic 112, 0.97.0). Only the kernel writes them; a plugin reads the ones for the voice id it
 * asks about and never sees another voice's. Needs `"needs": ["voiceEdits"]` in the manifest.
 * The text is the writer's document text: do not log it.
 */
export interface VoiceEditsApi {
  /**
   * How many edits are kept for `voiceId`, optionally only those kept after `since`.
   * @example
   * ```ts
   * const kept = await api.voiceEdits.count('plain-voice')
   * if (kept >= 5) console.log(`${kept} edits to learn from`)
   * ```
   */
  count(voiceId: string, since?: number): Promise<number>
  /**
   * The edits kept for `voiceId`, newest first.
   * @example
   * ```ts
   * const edits = await api.voiceEdits.list('plain-voice', { limit: 20 })
   * const shortened = edits.filter((e) => e.after.length < e.before.length).length
   * ```
   */
  list(voiceId: string, options?: VoiceEditsListOptions): Promise<VoiceEdit[]>
}

/** One kept copy of a document (Epic 128, 0.109.0): `id` names it, `at` is when it was kept (ms since 1970). */
export interface SnapshotInfo {
  id: string
  at: number
}

/**
 * `api.snapshots`: the copies of a document Veneer keeps on its own (when it opens, and at most
 * every five minutes while it changes), kept for seven days (Epic 128, 0.109.0). Read only: a
 * plugin cannot add or remove one. The path is a project path as `api.vault.read` takes it. The
 * text is the writer's document text: do not log it.
 */
export interface SnapshotsApi {
  /**
   * The kept copies of `path`, newest first; an empty list when there are none. Rejects
   * `vault/out-of-scope` for a path outside the open project.
   * @example
   * ```ts
   * const copies = await api.snapshots.list('Posts/launch.md')
   * const newest = copies[0]
   * if (newest) console.log(new Date(newest.at).toISOString())
   * ```
   */
  list(path: string): Promise<SnapshotInfo[]>
  /**
   * The text of one kept copy. Rejects `vault/bad-snapshot` for an id that is not one of
   * `path`'s copies and `vault/out-of-scope` for a path outside the open project.
   * @example
   * ```ts
   * const [newest] = await api.snapshots.list('Posts/launch.md')
   * const then = newest ? await api.snapshots.read('Posts/launch.md', newest.id) : ''
   * ```
   */
  read(path: string, id: string): Promise<string>
}

/** The longest block text the kernel keeps (longer is cut at a line break). */
export const MAX_CONTEXT_BLOCK_LENGTH = 12000

/** How long the kernel waits for a context provider (ms). */
export const CONTEXT_PROVIDER_TIMEOUT_MS = 3000

/** The longest `RewriteMark.note` kept (longer is cut). */
export const MAX_REWRITE_MARK_NOTE = 60

/** A model tool's argument values: what the model sent for the declared parameters. */
export type ModelToolArgs = Record<string, string | number>

/** The answer to the model's call, as text. */
export type ModelToolHandler = (args: ModelToolArgs) => string | Promise<string>

/**
 * `contributes.help` (Story 31.1, AD-5): the plugin's Help chapter. `file` is a markdown file
 * inside the plugin folder (no leading `/`, no `..`, ending in `.md`); `title` defaults to the
 * plugin's `name`. The kernel reads the file only when the writer opens the chapter, so no
 * plugin code runs to show it. In the chapter, a link `[New note](command:my-plugin:new-note)`
 * runs that command (and closes Help); only `command:` and `https:` links are live. Example:
 * `"help": { "file": "HELP.md", "title": "My plugin" }`.
 *
 * Pictures (0.112.0): `![What it shows](images/name.png)` shows `images/name.png` from the
 * plugin's folder, and `images/name-dark.png` in the dark theme when it is there. Only PNG files
 * directly in `images/`, named with letters, digits, `_`, and `-`, up to 1 MB each. A web
 * address, another folder, a link, or another plugin's file is never read, and a picture that
 * cannot be shown leaves nothing behind. The chat is given the description, not the file.
 */
export interface HelpContribution {
  file: string
  title?: string
}

/**
 * One `contributes.tips` entry (Story 114.1, AD-5): a one-sentence tip about a small thing a
 * writer would not find alone. `id` is `<pluginId>:<name>`; `text` is one plain sentence (up to
 * 200 characters, one line); `command` names the command that does or shows it (a button beside
 * the tip runs it); `setting` names the setting the tip depends on (the tip says so when it is
 * off, with a button that opens the setting); `projectType` limits the tip to those project
 * types, like other contributions. A `command` or `setting` that carries this plugin's own id
 * must be declared in the same manifest. Added in 0.99.0.
 *
 * @example
 * // manifest.json: "contributes": { "tips": [{ "id": "my-plugin:edge", "text": "Move the pointer to the left edge and the sidebar slides out." }] }
 * const tip: TipContribution = { id: 'my-plugin:edge', text: 'Move the pointer to the left edge and the sidebar slides out.' }
 */
export interface TipContribution {
  id: string
  text: string
  command?: string
  setting?: string
  projectType?: string | string[]
}

/**
 * One `contributes.modelTools` entry (Story 27.2, AD-5). `id` is `<pluginId>:<name>`; `name` is
 * what the permission question shows ("Let the model use <plugin>: <name>?"); `description`
 * tells the model when to use it; `parameters` is a small JSON schema (an object with string and
 * number properties).
 */
export interface ModelToolContribution {
  id: string
  name: string
  description: string
  parameters: {
    type: 'object'
    properties: Record<string, { type: 'string' | 'number'; description?: string }>
    required?: string[]
  }
}

/** Error codes for `api.sources` (Story 27.1). */
export const SOURCES_ERROR = {
  /** The manifest does not say `needs: ["sourceFolders"]`. */
  undeclared: 'sources/undeclared',
  /** A folder ID this plugin was not granted. */
  unknownFolder: 'sources/unknown-folder',
  /** A path that is absolute, has `..`, or leaves the granted folder. */
  outOfScope: 'sources/out-of-scope',
  /** The file or folder is not there. */
  notFound: 'sources/not-found',
  /** The file is not markdown or plain text, or is over the size cap. */
  unreadable: 'sources/unreadable',
  /** A project folder this Mac has not allowed yet, or `scope: 'project'` with no project open (0.108.0). */
  notAllowed: 'sources/not-allowed',
  /** `scope: 'project'` asked while no project is open (0.108.0). */
  noProject: 'sources/no-project'
} as const

/** Error codes for `api.widgets` and a widget package (Epic 90, 0.88.0). */
export const WIDGET_ERROR = {
  /** A widget wrote to the project without `writes: true` in its manifest entry. */
  readOnly: 'widget/read-only',
  /** A widget id the plugin's manifest does not declare. */
  undeclared: 'widget/undeclared',
  /** A card view with a `DomView` or a malformed row. */
  badView: 'widget/bad-view'
} as const

/** The most text `api.sources.read` returns: 1 MB. */
export const MAX_SOURCE_READ_BYTES = 1024 * 1024
/** `api.sources.search` returns at most this many hits. */
export const MAX_SOURCE_HITS = 50

/** A folder the writer granted a plugin. The plugin never sees its real path. */
export interface SourceFolder {
  /** Opaque; pass it to the other `api.sources` calls. */
  id: string
  /** The folder's own name, e.g. `Notes vault`. */
  name: string
  /**
   * The hidden folders directly inside it, such as `.obsidian` or `.git` (at most 10, sorted).
   * A plugin can tell an Obsidian vault by `.obsidian` without being able to list hidden folders.
   */
  markers: string[]
  /**
   * `user` for a folder every project sees, `project` for one the open project lists in its own
   * `.veneer/sources.json`. Added in 0.108.0.
   */
  scope: 'user' | 'project'
  /**
   * False for a project folder this Mac has not allowed yet; `list`, `stat`, `read`, and `search`
   * reject `sources/not-allowed` on it until the writer allows it. Always true for `user`.
   * Added in 0.108.0.
   */
  allowed: boolean
  /** True for a project folder that is not on this Mac (moved or renamed). Added in 0.108.0. */
  missing?: boolean
}

/** Options for `api.sources.pickFolder` (0.108.0). */
export interface SourcePickOptions {
  /**
   * `user` (the default) grants the folder to every project. `project` lists it in the open
   * project's `.veneer/sources.json`, so it travels with the project folder; it needs an open
   * project (`sources/no-project` otherwise).
   */
  scope?: 'user' | 'project'
}

/** One entry of `api.sources.list`. */
export interface SourceEntry {
  name: string
  /** Relative to the granted folder, with `/` separators; pass it to `read` or `list`. */
  path: string
  kind: 'file' | 'folder'
  /** When the file or folder last changed, in milliseconds since the epoch. Added in 0.88.0. */
  modified?: number
  /** A file's size in bytes (folders have none). Added in 0.88.0. */
  size?: number
}

/** Options for `api.sources.list` (0.88.0). */
export interface SourceListOptions {
  /** `notes` (the default) lists folders and markdown or text files; `all` lists every file kind. */
  files?: 'notes' | 'all'
}

/** What `api.sources.stat` tells about one file or folder (0.88.0). */
export interface SourceStat {
  kind: 'file' | 'folder'
  /** Size in bytes; 0 for a folder. */
  size: number
  /** When it last changed, in milliseconds since the epoch. */
  modified: number
}

/** One note found by `api.sources.search`. */
export interface SourceHit {
  /** Relative to the granted folder, with `/` separators. */
  path: string
  /** The note's first heading, or its file name without the extension. */
  title: string
  /** One-based line of the match; 1 when only the title matched. */
  line: number
  /** The matching line shortened around the hit, as `api.vault.search` does. */
  snippet: string
}

/** Options for `api.sources.search`. */
export interface SourceSearchOptions {
  /** At most this many hits, up to `MAX_SOURCE_HITS`; the default is `MAX_SOURCE_HITS`. */
  limit?: number
}

/**
 * Read-only folders the writer grants a plugin (Story 27.1, AD-6): a notes vault, a research
 * folder. The manifest must say `needs: ["sourceFolders"]` (the install warning shows it as
 * "Read folders you choose, outside your project"). The writer picks each folder in a native
 * dialog; main keeps the real path and checks every call stays inside it, refusing `..`,
 * absolute paths, and links that leave the folder. There is no write, rename, or delete here.
 * Removing the plugin removes its grants.
 */
export interface SourcesApi {
  /**
   * Opens the folder dialog; resolves with the granted folder, or null when the writer cancels.
   * Choosing a folder the plugin already has returns the existing grant.
   * @example
   * ```ts
   * const vault = await api.sources.pickFolder('Choose your notes folder')
   * if (vault) console.log(`Granted ${vault.name}`)
   * ```
   * With `{ scope: 'project' }` (0.108.0) the folder is listed in the open project's
   * `.veneer/sources.json` and counts as allowed on this Mac, because the writer just picked it.
   * @example
   * ```ts
   * const own = await api.sources.pickFolder('Choose a folder for this project', { scope: 'project' })
   * if (own) console.log(`${own.name} belongs to this project`)
   * ```
   */
  pickFolder(label?: string, options?: SourcePickOptions): Promise<SourceFolder | null>
  /**
   * The folders this plugin was granted, plus (0.108.0) the ones the open project lists for it.
   * A project folder this Mac has not allowed has `allowed: false`.
   * @example
   * ```ts
   * for (const folder of await api.sources.folders()) console.log(folder.name)
   * ```
   */
  folders(): Promise<SourceFolder[]>
  /**
   * Forgets a grant; the folder itself is untouched. An unknown ID is ignored.
   * @example
   * ```ts
   * const [{ id: folderId }] = await api.sources.folders()
   * await api.sources.remove(folderId)
   * ```
   */
  remove(id: string): Promise<void>
  /**
   * Asks the writer, in a question the kernel draws, whether this Mac may read a project folder
   * the project lists. Resolves true when they pick Allow and false on Not now. The plugin never
   * grants a folder itself. Added in 0.108.0.
   * @example
   * ```ts
   * const waiting = (await api.sources.folders()).filter((f) => !f.allowed)
   * for (const folder of waiting) if (await api.sources.allow(folder.id)) console.log('allowed')
   * ```
   */
  allow(id: string): Promise<boolean>
  /**
   * The folders and markdown or text files directly inside `dir` (the granted folder's top when
   * left out), folders first, skipping `.obsidian`, `.git`, `.trash`, `node_modules`, and hidden
   * files. Rejects `sources/out-of-scope` for a path that leaves the folder. Each entry carries
   * `modified` and `size`. With `{ files: 'all' }` (0.88.0) every file kind is listed, not only
   * notes; hidden files and the skipped folders stay skipped.
   * @example
   * ```ts
   * const [{ id: folderId }] = await api.sources.folders()
   * const entries = await api.sources.list(folderId, 'Projects', { files: 'all' })
   * console.log(entries.map((e) => e.name))
   * ```
   */
  list(id: string, dir?: string, options?: SourceListOptions): Promise<SourceEntry[]>
  /**
   * The kind, size, and modified time of one file or folder, such as a token file whose age a
   * widget shows. Rejects `sources/out-of-scope` or `sources/not-found`. Added in 0.88.0.
   * @example
   * ```ts
   * const [{ id: folderId }] = await api.sources.folders()
   * const info = await api.sources.stat(folderId, 'token.json')
   * console.log(info.modified)
   * ```
   */
  stat(id: string, path: string): Promise<SourceStat>
  /**
   * One markdown or plain-text file's text, up to `MAX_SOURCE_READ_BYTES`. Rejects
   * `sources/out-of-scope`, `sources/not-found`, or `sources/unreadable`.
   * @example
   * ```ts
   * const [{ id: folderId }] = await api.sources.folders()
   * const text = await api.sources.read(folderId, 'Ideas/Island.md')
   * console.log(text.length)
   * ```
   */
  read(id: string, path: string): Promise<string>
  /**
   * Searches the folder's `.md` files for `query` (case-insensitive, literal) in their text and
   * titles, skipping the folders `list` skips. It gives up after about two seconds per folder
   * and returns what it found, at most `limit` hits (`MAX_SOURCE_HITS` at most), notes whose
   * title matches first. Aborting `signal` rejects with `canceled` and stops the walk at the
   * next file, so a cancelled search of a huge folder stops reading.
   * @example
   * ```ts
   * const [{ id: folderId }] = await api.sources.folders()
   * const hits = await api.sources.search(folderId, 'lighthouse', { limit: 10 })
   * console.log(hits.map((h) => h.title))
   * ```
   */
  search(
    id: string,
    query: string,
    options?: SourceSearchOptions,
    signal?: AbortSignal
  ): Promise<SourceHit[]>
}

/** What a plugin asks the writer's image provider for (Epic 26). */
export interface PluginImageRequest {
  /** What the image shows. */
  prompt: string
  /** How many to make, 1 to 4; 1 when left out. */
  count?: 1 | 2 | 3 | 4
  /** The picture's shape; `landscape` when left out. */
  shape?: 'landscape' | 'square' | 'portrait'
}

/** What `api.providers.image` answers: the picture files' bytes, in the order made. */
export interface PluginImages {
  images: Uint8Array[]
  /** The kind of file every entry in `images` is. */
  mime: 'image/png' | 'image/jpeg'
}

/**
 * The writer's models (FR-34, AD-11). Requests go to the default provider through the kernel;
 * a plugin gets text or a `VeneerError` and never a key, a URL, or the provider list. Only a
 * plugin whose manifest declares a tool with `needsProvider` or `canAskModel` may call it
 * (`plugin/undeclared-contribution` otherwise). Failures reject with `offline`, `auth`,
 * `rate-limit`, `server`, `timeout`, or `canceled`, and a sentence naming the provider. While a
 * tool's handler runs for the selection box, the kernel adds the project's rules files as a system
 * message to these calls (unless the tool declares `projectRules: false`); the plugin never sees
 * them (0.80.0).
 */
export interface ProvidersApi {
  /**
   * The whole reply.
   * @example
   * ```ts
   * const reply = await api.providers.complete({
   *   messages: [{ role: 'user', content: 'Give me a synonym for "quick".' }]
   * })
   * ```
   */
  complete(request: PluginCompletion, signal?: AbortSignal): Promise<string>
  /**
   * Calls `onText` with each piece as it arrives, in order, then resolves.
   * @example
   * ```ts
   * let text = ''
   * await api.providers.stream(
   *   { messages: [{ role: 'user', content: 'Rewrite: The cat sat.' }] },
   *   (piece) => { text += piece }
   * )
   * ```
   */
  stream(
    request: PluginCompletion,
    onText: (text: string) => void,
    signal?: AbortSignal
  ): Promise<void>
  /**
   * Makes pictures with the writer's Images provider (Settings > Providers > Images; the key
   * never leaves the app). Rejects `provider/none` when no image provider is set up, `ai/off`
   * while AI features are off, and the usual provider codes; the same manifest rule as `complete`
   * applies. Save an image with `api.vault.saveAttachment`.
   * @example
   * ```ts
   * const { images, mime } = await api.providers.image({
   *   prompt: 'A lighthouse at dusk, watercolor, no text',
   *   count: 2,
   *   shape: 'landscape'
   * })
   * console.log(`${images.length} ${mime} images`)
   * ```
   */
  image(request: PluginImageRequest, signal?: AbortSignal): Promise<PluginImages>
}

/** The most bytes a request body or a `bytes` response may hold (a book's files, an EPUB). */
export const MAX_NET_BYTES = 100 * 1024 * 1024

/** A file in a multipart upload (Story 9.8). */
export interface NetFile {
  /** The file name the service sees. */
  name: string
  /** Its media type; `application/octet-stream` when left out. */
  type?: string
  data: Uint8Array
}

/** One part of a multipart upload: a text field, or a file. */
export type NetFormField = { name: string; value: string } | { name: string; file: NetFile }

/** A `multipart/form-data` body (Story 9.8). Main builds it and sets the content type itself. */
export interface NetForm {
  form: NetFormField[]
}

/** What `api.net.permission` answers for one address (Epic 41). */
export type NetPermission = 'allowed' | 'ask' | 'declined' | 'blocked'

/**
 * What `api.net.requestAccess` answers for one address: a `NetPermission`, or `unresolved` (the
 * address's name leads nowhere) or `offline` (this computer has no connection, so nothing could
 * be told). Added in 0.73.0.
 */
export type NetAccess = NetPermission | 'unresolved' | 'offline'

/** A request for `api.net.fetch` (FR-51, AD-6). */
export interface NetRequest {
  /** An `http:` or `https:` address with no username or password. */
  url: string
  /** Defaults to `GET`. */
  method?: 'GET' | 'HEAD' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  /** Request headers. `Cookie` and `Host` are not passed on. */
  headers?: Record<string, string>
  /**
   * The body, for methods that take one: text, raw bytes (up to `MAX_NET_BYTES`), or a multipart
   * form (`{ form: [...] }`, files included, up to `MAX_NET_BYTES` in all).
   */
  body?: string | Uint8Array | NetForm
  /**
   * How to read the answer: `text` (the default; `NetResponse.text`, cut off at 5 MB) or `bytes`
   * (`NetResponse.data`, up to `MAX_NET_BYTES`, for a downloaded file).
   */
  as?: 'text' | 'bytes'
  /**
   * Headers whose value is a sealed secret (`contributes.secrets`, Story 44.1): header name to
   * `{ secret, prefix? }`. Main reads the key and sets the header to `prefix + key` as it sends,
   * so the plugin never holds the key. The address must be `https:` and its host (after any
   * redirect too) one the secret lists in `hosts`, or the call rejects `net/secret-host` and
   * nothing is sent. A secret with no stored value rejects `secrets/missing`. A header may not
   * be in both `headers` and `secretHeaders`.
   *
   * `basic: true` (0.77.0) sends `Basic ` plus the base64 of the stored value instead, for a key
   * stored as `user:password` (a `form: 'basic'` secret); it may not be combined with `prefix`.
   * A secret with `writerHost` goes only to the site address the writer typed with it.
   *
   * `{ oauth: name }` (0.78.0) sends `Bearer ` plus the access token of a service declared in
   * `contributes.oauth` and signed in with `api.oauth.signIn`, only to that service's `hosts`
   * (redirects too). Main refreshes the token when it is about to expire, and once more when the
   * service answers 401. A service the writer has not signed in to rejects `oauth/signed-out` and
   * nothing is sent. It may not be combined with `secret`, `prefix`, or `basic`.
   *
   * `token: 'ghost-admin'` (0.83.0) on a key entry sends `prefix` plus a short-lived signed token
   * main makes from the stored value (a Ghost Admin API key, `id:secret`) for every request and
   * redirect, instead of the key itself. A stored value that is not such a key rejects
   * `secrets/invalid` and nothing is sent. It may not be combined with `basic` or `oauth`, and
   * no other token name is accepted (`net/invalid`).
   */
  secretHeaders?: Record<string, SecretHeaderUse>
  /**
   * What to do with a redirect: `follow` (the default; up to five hops, each checked) or `manual`,
   * which hands a 3xx answer back as it is, with its `location` header, so the plugin can follow
   * the chain itself and report it (a link checker). Each hop the plugin then fetches is checked
   * like any request, including the local-address block. Added in 0.73.0.
   *
   * @example
   * ```ts
   * const hop = await api.net.fetch({ url: 'http://example.com/old', method: 'HEAD', redirect: 'manual' })
   * if (hop.status >= 300 && hop.status < 400) console.log('moved to', hop.headers['location'])
   * ```
   */
  redirect?: 'follow' | 'manual'
}

/** What `api.net.fetch` resolves with: any status, since a 404 is an answer, not a failure. */
export interface NetResponse {
  status: number
  ok: boolean
  /** Response headers, names in lowercase. */
  headers: Record<string, string>
  /** The body as text, cut off at 5 MB. Empty when the request asked for `bytes`. */
  text: string
  /** The body's bytes, when the request asked for `as: 'bytes'`. */
  data?: Uint8Array
  /** True when the body was cut off at the limit. */
  truncated: boolean
  /**
   * The address the answer came from: the request's own address, or the last one after redirects
   * were followed. Added in 0.73.0.
   *
   * @example
   * ```ts
   * const response = await api.net.fetch({ url: 'http://example.com/old' })
   * if (response.redirected) console.log('now lives at', response.url)
   * ```
   */
  url: string
  /**
   * True when one or more redirects were followed to reach `url`. Always false with
   * `redirect: 'manual'`. Added in 0.73.0.
   *
   * @example
   * ```ts
   * const response = await api.net.fetch({ url: 'http://example.com/old' })
   * console.log(response.redirected ? 'moved' : 'in place')
   * ```
   */
  redirected: boolean
}

/** The most addresses one `api.net.requestAccess` call may ask about. Added in 0.73.0. */
export const MAX_NET_ACCESS_URLS = 200

/**
 * The network (FR-51, AD-6). Plugins never reach the network themselves: the renderer is
 * sandboxed, and this is main's proxied fetch. A tool marked `readOnly` is refused
 * (`plugin/read-only-tool`). Any other tool makes the writer confirm the first time
 * ("<Tool> from <Plugin> wants to connect to example.com. Allow it?"); declining rejects
 * `plugin/declined` and nothing is sent. From a command or an event handler the same first-time
 * question is asked in a notice ("<Plugin> wants to connect to example.com. Allow it?"), once per
 * plugin and address; declining rejects `plugin/declined`. Addresses on this computer or its local
 * network are refused (`net/blocked`), and so is a redirect to one, unless the writer has allowed
 * that address for this plugin in Settings > Plugins. Bodies may be text, bytes, or a multipart
 * form, and an answer may be read as bytes (see `NetRequest`). Failures reject with `offline`,
 * `timeout`, `canceled`, `net/blocked`, `net/invalid`, `net/secret-host`, `secrets/missing`, or
 * `net/too-large`, and a plain sentence.
 */
export interface NetApi {
  /**
   * Whether a fetch of `url` would go ahead, without sending anything and without asking:
   * `allowed` (the writer has said yes for this plugin and address), `ask` (a fetch would raise
   * the Allow question first), `declined` (the writer said no this session), or `blocked` (an
   * address on this computer or its local network that the writer has not allowed in Settings >
   * Plugins, or not a web address). It grants nothing.
   * @example
   * ```ts
   * const state = await api.net.permission('https://example.com/api/words')
   * if (state === 'ask') console.log('Waiting for you to allow example.com')
   * ```
   */
  permission(url: string): Promise<NetPermission>
  /**
   * Asks the writer once for every address in `urls` that is not decided yet, so a link checker
   * with 30 links on 30 sites asks one question, not 30. From a command or an event the question
   * is a notice ("<Plugin> wants to visit 23 sites, <reason>. Allow it?", with the list of sites
   * shown on request); in a tool run the tool's own network question covers it. `reason` is a
   * short phrase (up to 120 characters) that finishes "wants to visit N sites, ...", for example
   * `to check they work`. The answer is kept per address, as the single-address question keeps
   * it, so allowed addresses fetch without asking. Resolves to one answer per entry of `urls`, in
   * order: `allowed`, `declined` (the writer said no), `blocked` (an address on this computer
   * or its local network the writer has not allowed in Settings > Plugins, or not a web
   * address), `unresolved` (the address's name leads nowhere), or `offline` (this computer has no
   * connection, so no name could be looked up). In a tool run the tool's own question covers it
   * and nothing is remembered, as with `fetch`. Rejects `net/invalid` for more than `MAX_NET_ACCESS_URLS` addresses, or `plugin/unavailable`. Added in
   * 0.73.0.
   *
   * @example
   * ```ts
   * const answers = await api.net.requestAccess(['https://example.com/a', 'https://other.org/b'], 'to check they work')
   * const checkable = answers.filter((answer) => answer === 'allowed').length
   * const offline = answers.includes('offline')
   * ```
   */
  requestAccess(urls: string[], reason: string): Promise<NetAccess[]>
  /**
   * One request, answered in full.
   * @example
   * ```ts
   * const response = await api.net.fetch({ url: 'https://example.com/api/words?q=quick' })
   * const words = response.ok ? (JSON.parse(response.text) as string[]) : []
   * ```
   */
  fetch(request: NetRequest, signal?: AbortSignal): Promise<NetResponse>
}

/** Error codes for `api.history` (Story 9.13). */
export const HISTORY_ERROR = {
  /** A loose file is open: history needs a project folder. */
  noProject: 'history/no-project',
  /** The project is not a repository yet; `init` first. */
  notRepository: 'history/not-a-repository',
  /** An unknown commit, branch, or a file that isn't in the commit. */
  notFound: 'history/not-found',
  /** A bad argument: an empty message, a path outside the project. */
  invalid: 'history/invalid',
  /** Switching or merging with changes not yet in a save point. */
  uncommitted: 'history/uncommitted',
  /** A merge that conflicts; nothing changed. */
  conflict: 'history/conflict',
  /** A branch or tag name already in use. */
  exists: 'history/exists',
  /** A remote reached over SSH, which Veneer's git cannot do; HTTPS only. */
  sshUnsupported: 'history/ssh-unsupported',
  /** Git failed on disk; the message says what. */
  failed: 'history/failed'
} as const

/** Error codes for `api.projectData` (Story 9.26). */
export const PROJECT_DATA_ERROR = {
  /** A loose file is open: project data needs a project folder. */
  noProject: 'projectData/no-project',
  /** The file on disk is not valid JSON; it is left as it is. */
  invalid: 'projectData/invalid',
  /** A value over 1 MB, or a plugin's data over 20 MB in the project. */
  tooLarge: 'projectData/too-large',
  /** A key that is not allowed. */
  badKey: 'projectData/bad-key'
} as const

/** The most serialized bytes one `api.projectData` key holds. */
export const MAX_PROJECT_DATA_KEY_BYTES = 1_000_000
/** The most serialized bytes one plugin's project data holds in a project. */
export const MAX_PROJECT_DATA_PLUGIN_BYTES = 20_000_000

/**
 * Emitted to the owning plugin only, when a pull, checkout, or merge (or any tool outside Veneer)
 * changes or removes one of its `api.projectData` files. Veneer's own writes do not emit it.
 */
export interface ProjectDataChangedEvent extends VeneerEvent {
  readonly type: 'project-data:changed'
  readonly key: string
}

/**
 * Structured data that belongs to the open project (Story 9.26): a graph's node positions, a
 * timeline's lane order, a book's chapter order. Each key is a JSON file at
 * `.veneer/data/<pluginId>/<key>.json` in the project, written atomically, so it syncs and goes
 * into history with the manuscript. A plugin reaches only its own keys, and removing a plugin
 * keeps its data (it belongs to the book). Keep it for data, not for text the writer reads. A
 * loose file has no project: every call rejects `projectData/no-project`.
 */
export interface ProjectDataApi {
  /**
   * The value under `key`, or null when none is stored. Rejects `projectData/invalid` when the
   * file on disk is not valid JSON, and `projectData/bad-key` for a key that is not allowed.
   *
   * @example
   * ```ts
   * const positions = (await api.projectData.read('graph-positions')) ?? {}
   * console.log(Object.keys(positions as object).length, 'nodes placed')
   * ```
   */
  read(key: string): Promise<unknown>
  /**
   * Stores `value` (anything `JSON.stringify` accepts) under `key`, replacing the old one.
   * Keys are lowercase letters, digits, `.`, `_` and `-`, up to 64 characters, starting with a
   * letter or digit. A value is at most 1 MB serialized, and a plugin's data at most 20 MB per
   * project, else `projectData/too-large`.
   *
   * @example
   * ```ts
   * await api.projectData.write('graph-positions', { 'chapters/one.md': { x: 120, y: 48 } })
   * ```
   */
  write(key: string, value: unknown): Promise<void>
  /**
   * Removes `key`; one that isn't stored is ignored.
   *
   * @example
   * ```ts
   * await api.projectData.delete('graph-positions')
   * ```
   */
  delete(key: string): Promise<void>
  /**
   * Every key this plugin has stored in the project, sorted.
   *
   * @example
   * ```ts
   * for (const key of await api.projectData.keys()) console.log(key)
   * ```
   */
  keys(): Promise<string[]>
}

/** Error codes for `api.projectFolder` (Epic 122, 0.103.0). */
export const PROJECT_FOLDER_ERROR = {
  /** The manifest does not name a `projectFolder`. */
  undeclared: 'projectFolder/undeclared',
  /** A loose file is open: the folder needs a project. */
  noProject: 'projectFolder/no-project',
  /** A file that is not valid JSON on disk. */
  invalid: 'projectFolder/invalid',
  /** A path that is not a relative `.json` or `.md` path inside the folder. */
  badPath: 'projectFolder/bad-path',
  /** A file or folder over its size limit. */
  tooLarge: 'projectFolder/too-large',
  /** The folder could not be reached, read, or written. */
  failed: 'projectFolder/failed'
} as const

/** The most serialized bytes one `api.projectFolder` file holds. */
export const MAX_PROJECT_FOLDER_FILE_BYTES = 1_000_000
/** The most serialized bytes one plugin's project folder holds. */
export const MAX_PROJECT_FOLDER_TOTAL_BYTES = 20_000_000

/**
 * A folder the plugin owns under `.veneer/<name>/` in the open project (its manifest's
 * `projectFolder`): JSON files at relative paths that may hold `/`, written atomically, so they
 * sync and go into history with the manuscript. Use it where `api.projectData`'s flat keys are
 * not enough, such as one file of notes per document at the document's own path. A path ends in
 * `.json` (any value, kept as JSON) or `.md` (a string, kept as the markdown text it is; 0.107.0), has no empty, `.`, or `..` part, and stays inside the folder. A loose file has no
 * project: every call rejects `projectFolder/no-project`. Added in 0.103.0.
 */
export interface ProjectFolderApi {
  /**
   * The value at `path`, or null when none is stored.
   *
   * @example
   * ```ts
   * const notes = ((await api.projectFolder.read('chapters/one.md.json')) ?? []) as unknown[]
   * console.log(notes.length, 'notes')
   * ```
   */
  read(path: string): Promise<unknown>
  /**
   * Stores `value` at `path`, replacing the old one and making the folders it needs. A value is
   * at most 1 MB serialized and the folder at most 20 MB, else `projectFolder/too-large`.
   *
   * @example
   * ```ts
   * await api.projectFolder.write('chapters/one.md.json', [{ id: 'a1', text: 'check this' }])
   * ```
   */
  write(path: string, value: unknown): Promise<void>
  /**
   * Removes the file at `path` (and any folder left empty); one that isn't there is ignored.
   *
   * @example
   * ```ts
   * await api.projectFolder.delete('chapters/one.md.json')
   * ```
   */
  delete(path: string): Promise<void>
  /**
   * Moves one file, or a whole subfolder when both paths name a folder (no `.json` ending), to a
   * new path. Resolves false when nothing was at `from`; rejects when something is at `to`.
   *
   * @example
   * ```ts
   * const moved = await api.projectFolder.move('chapters/one.md.json', 'chapters/first.md.json')
   * console.log(moved ? 'moved' : 'nothing to move')
   * ```
   */
  move(from: string, to: string): Promise<boolean>
  /**
   * Every file path in the folder, sorted, optionally only those starting with `prefix`.
   *
   * @example
   * ```ts
   * for (const path of await api.projectFolder.list('chapters/')) console.log(path)
   * ```
   */
  list(prefix?: string): Promise<string[]>
}

/** Error codes for `api.reports` (Epic 104, 0.94.0). */
export const REPORTS_ERROR = {
  /** The manifest does not say `needs: ["reports"]`. */
  undeclared: 'reports/undeclared',
  /** A loose file is open: saved reports need a project folder. */
  noProject: 'reports/no-project',
  /** A report over 2 MB serialized. */
  tooBig: 'reports/too-big',
  /** A report that is not `{ title, data }` of plain JSON, or a document path or count that is not allowed. */
  invalid: 'reports/invalid',
  /** No saved report has that id. */
  notFound: 'reports/not-found',
  /** The reports folder could not be reached, read, or written. */
  failed: 'reports/failed'
} as const

/** The most serialized bytes one saved report holds. */
export const MAX_REPORT_BYTES = 2_000_000

/** What a plugin hands `api.reports.save`: its own JSON in `data`, and a title and summary for lists. */
export interface ReportInput {
  /** One line naming the run, for a history row ("Sapling, 82% likely AI"). At most 200 characters. */
  readonly title: string
  /** An optional second line (a score, a count). At most 500 characters. */
  readonly summary?: string
  /** The plugin's own data: anything `JSON.stringify` accepts. Kept as it is. */
  readonly data: unknown
  /** A hash of the document's text when the report was made, so a plugin can tell a report is stale. At most 128 characters. */
  readonly docHash?: string
}

/** A saved report without its `data`, as `list` returns it. */
export interface ReportEntry {
  /** Sortable and unique: a UTC timestamp and a short random suffix. */
  readonly id: string
  /** When it was saved, ISO 8601 UTC. */
  readonly createdAt: string
  /** The project-relative path of the document it is about (it follows a rename). */
  readonly docPath: string
  readonly title: string
  readonly summary?: string
  readonly docHash?: string
  /** The size of the saved file in bytes. */
  readonly bytes: number
}

/** A saved report with the plugin's own `data`. */
export interface SavedReport extends ReportEntry {
  readonly data: unknown
}

/** What `api.reports.list` returns for one document. */
export interface ReportList {
  /** This document's reports, newest first. */
  readonly entries: ReportEntry[]
  /** The bytes all of this plugin's reports take in the project, for a "Reports take 3 MB" line. */
  readonly totalBytes: number
}

/** A document that has reports but is no longer in the project. */
export interface ReportOrphan {
  readonly docPath: string
  readonly count: number
  readonly bytes: number
}

/** Tells a plugin which document's reports changed here (a save or a removal; not another window's). */
export interface ReportsChangedEvent {
  readonly docPath: string
}

/**
 * A plugin's saved reports (Epic 104, 0.94.0): one JSON file per run, per document, in the open
 * project at `.veneer/reports/<pluginId>/<document>/<id>.json`, written atomically, so history
 * syncs and goes into git with the manuscript. Needs `"needs": ["reports"]` in the manifest. A
 * plugin reaches only its own reports. Nothing is written until the first save. A loose file has
 * no project: every call rejects `reports/no-project`. Nothing is logged but ids and byte counts.
 * Use it for a result that took time or money to make; use `projectData` for small settings.
 */
export interface ReportsApi {
  /**
   * Saves one run's report for `docPath` and returns its entry. Rejects `reports/too-big` over
   * 2 MB and `reports/invalid` for a report that is not plain JSON.
   *
   * @example
   * ```ts
   * const entry = await api.reports.save('essays/sleep.md', {
   *   title: 'Sapling, 82% likely AI',
   *   summary: 'Mixed',
   *   data: { score: 0.82, passages: [{ text: 'First, it is important to note', score: 0.97 }] }
   * })
   * console.log(entry.id, entry.bytes)
   * ```
   */
  save(docPath: string, report: ReportInput): Promise<ReportEntry>
  /**
   * The reports for `docPath`, newest first, without their `data`, and the folder's total size.
   *
   * @example
   * ```ts
   * const { entries, totalBytes } = await api.reports.list('essays/sleep.md')
   * for (const entry of entries) console.log(entry.createdAt, entry.title)
   * console.log(`${totalBytes} bytes in all`)
   * ```
   */
  list(docPath: string): Promise<ReportList>
  /**
   * The full report with this id. Rejects `reports/not-found`.
   *
   * @example
   * ```ts
   * const { entries } = await api.reports.list('essays/sleep.md')
   * const report = await api.reports.read(entries[0].id)
   * console.log(report.title, report.data)
   * ```
   */
  read(id: string): Promise<SavedReport>
  /**
   * Removes the report with this id; one that is not saved is ignored.
   *
   * @example
   * ```ts
   * const { entries } = await api.reports.list('essays/sleep.md')
   * await api.reports.remove(entries[0].id)
   * ```
   */
  remove(id: string): Promise<void>
  /**
   * Keeps the newest `keep` reports for `docPath` and removes the rest; `keep` of 0 removes them
   * all. Resolves to how many were removed.
   *
   * @example
   * ```ts
   * const gone = await api.reports.removeOlder('essays/sleep.md', 1)
   * console.log(`${gone} older reports deleted`)
   * ```
   */
  removeOlder(docPath: string, keep: number): Promise<number>
  /**
   * The documents that have reports but are no longer in the project, so a plugin can offer to
   * delete them. A deleted document keeps its reports until the writer says otherwise.
   *
   * @example
   * ```ts
   * for (const orphan of await api.reports.listOrphans()) console.log(orphan.docPath, orphan.count)
   * ```
   */
  listOrphans(): Promise<ReportOrphan[]>
  /**
   * Calls `listener` when this window saves or removes one of this plugin's reports.
   *
   * @example
   * ```ts
   * const subscription = api.reports.onChanged(({ docPath }) => console.log('reports changed for', docPath))
   * subscription.dispose()
   * ```
   */
  onChanged(listener: (event: ReportsChangedEvent) => void): Disposable
}

/** Error codes for `api.secrets` and `api.export` (Story 9.8). */
export const STORAGE_ERROR = {
  /** The system keychain could not be read or written. */
  keychain: 'secrets/keychain-unavailable',
  /** A name or value `api.secrets` can't hold. */
  badSecret: 'secrets/invalid',
  /** `get` or `set` on a sealed secret: only the writer's key prompt stores one, and none is read. */
  sealed: 'secrets/sealed',
  /** A `secretHeaders` entry names a secret with no stored value. */
  missing: 'secrets/missing',
  /** A `secretHeaders` request's address (or a redirect's) is not one of the secret's `hosts`. */
  secretHost: 'net/secret-host',
  /** `api.oauth` named a service the manifest does not declare (0.78.0). */
  oauthUnknown: 'oauth/unknown',
  /** A sign-in is needed, with no client stored yet (0.78.0). */
  oauthNeedsClient: 'oauth/needs-client',
  /** A request used an `oauth` header for a service the writer is not signed in to (0.78.0). */
  oauthSignedOut: 'oauth/signed-out',
  /** The sign-in failed; the message names the service's error code, never a token (0.78.0). */
  oauthFailed: 'oauth/failed',
  /** The bytes to save are over `MAX_NET_BYTES`. */
  tooLarge: 'export/too-large',
  /** The writer chose a place, but writing the file there failed. */
  writeFailed: 'export/write-failed',
  /** `exportPdf` was given a request it cannot draw (not HTML, a bad font path, or too large). */
  badPdf: 'export/bad-pdf'
} as const

/** One `secretHeaders` entry (a stored key, or 0.78.0 a signed-in service): see `NetRequest.secretHeaders`. */
export type SecretHeaderUse =
  | { secret: string; prefix?: string; basic?: true; token?: 'ghost-admin'; oauth?: undefined }
  | {
      oauth: string
      secret?: undefined
      prefix?: undefined
      basic?: undefined
      token?: undefined
    }

/**
 * Secret storage for a plugin (Story 9.8, AD-11): a service token, an API key. Values live in the
 * system keychain under this plugin's own ID, so no other plugin can read them, and main never
 * logs them. Names are lowercase letters, digits, `.`, `_` and `-`, up to 64 characters, and a
 * value is up to 8,192 characters. Removing the plugin removes its secrets.
 */
export interface SecretsApi {
  /**
   * The secret stored under `name`, or null. Rejects `secrets/sealed` for a sealed secret.
   *
   * @example
   * ```ts
   * const token = await api.secrets.get('service-token')
   * if (token === null) console.log('Ask the writer for a token first')
   * ```
   */
  get(name: string): Promise<string | null>
  /**
   * Stores or replaces a secret. Rejects `secrets/invalid` for a bad name or value, and
   * `secrets/keychain-unavailable` when the keychain refuses.
   *
   * @example
   * ```ts
   * const tokenTheWriterTyped = 'abc123'
   * await api.secrets.set('service-token', tokenTheWriterTyped)
   * ```
   */
  set(name: string, value: string): Promise<void>
  /**
   * Removes a secret; one that isn't stored is ignored.
   *
   * @example
   * ```ts
   * await api.secrets.delete('service-token')
   * ```
   */
  delete(name: string): Promise<void>
  /**
   * Whether a value is stored under `name`, sealed or not, without reading it.
   *
   * @example
   * ```ts
   * if (!(await api.secrets.has('service-key'))) console.log('No key yet')
   * ```
   */
  has(name: string): Promise<boolean>
  /**
   * Asks the writer for a sealed secret in a small window the app draws (the secret's label and
   * description, a masked field, Save and Cancel). The value goes straight to main and the plugin
   * never sees it. Resolves true when a value was saved, false when the writer cancelled. Rejects
   * `secrets/invalid` for a name the manifest does not seal.
   *
   * @example
   * ```ts
   * const saved = await api.secrets.prompt('service-key')
   * if (saved) console.log('Key stored; use it with secretHeaders')
   * ```
   */
  prompt(name: string): Promise<boolean>
  /**
   * The site address (a bare host name such as `example.com`) the writer typed with a
   * `writerHost` secret (0.77.0), so the plugin knows where to send its requests; the key itself
   * stays in main. Null without a stored key, or for a secret without `writerHost`. The host is
   * not secret.
   *
   * @example
   * ```ts
   * const host = await api.secrets.host('site-key')
   * if (host !== null) console.log(`Sending to https://${host}/api`)
   * ```
   */
  host(name: string): Promise<string | null>
}

/**
 * One `contributes.secrets` entry (Story 44.1, AD-5, AD-11): a key the plugin can use but never
 * read. `name` follows the `api.secrets` name rule; `label` is what the key field says; `hosts`
 * are the exact host names (no wildcard, port, or path; one to ten) the key may be sent to.
 * Example: `{ "name": "service-key", "label": "Service API key", "hosts": ["api.example.com"], "url": "https://example.com/settings/api" }`.
 */
export interface SecretContribution {
  name: string
  label: string
  /** The exact hosts the key may go to. Absent when `writerHost` is true (the writer names it). */
  hosts?: string[]
  /**
   * 0.77.0: the key belongs to the writer's own site, whose address is unknown when the manifest
   * is written (a self-hosted blog). `hosts` must then be left out: the key prompt asks for the
   * site address (https only) above the key, main stores it beside the key, and that host is
   * the key's only host. Read it with `api.secrets.host`.
   */
  writerHost?: true
  /**
   * 0.77.0: `'basic'` makes the key prompt ask for a user name and a password in two fields;
   * main stores them as `user:password`, for `secretHeaders` with `basic: true`.
   */
  form?: 'basic'
  /**
   * 0.106.0: the page where the writer finds or makes this key. The key prompt draws an Open the
   * key page button that opens it in the writer's browser. `https` only. For a `writerHost` key,
   * `{host}` stands for the host of the address the writer typed; the button stays disabled until
   * that address is valid.
   */
  url?: string
  description?: string
}

/**
 * One `contributes.oauth` entry (0.78.0, AD-5, AD-11): a service the writer signs in to through
 * their system browser with an OAuth 2 desktop flow (a loopback redirect and PKCE), using the
 * writer's own client. One to three per plugin. `name` follows the `api.secrets` name rule;
 * `label` is what the writer sees; `authorizeUrl`, `tokenUrl`, and `revokeUrl` are https;
 * `scopes` is one to ten scope strings; `hosts` is one to ten exact host names the access token
 * may be sent to (see `NetRequest.secretHeaders`); `setupHelp` is a Help anchor the client prompt
 * links to for the steps to make a client.
 */
export interface OAuthContribution {
  name: string
  label: string
  authorizeUrl: string
  tokenUrl: string
  revokeUrl?: string
  scopes: string[]
  hosts: string[]
  setupHelp?: string
}

/** What `api.oauth.status` says about a service. */
export type OAuthStatus = 'needs-client' | 'signed-out' | 'signed-in'

/** Options for `api.oauth.signIn`. */
export interface OAuthSignInOptions {
  /** Ask for the client ID and secret again, replacing the stored client (and signing out). */
  newClient?: boolean
}

/**
 * Sign in to a service declared in `contributes.oauth` (0.78.0, AD-6, AD-11). Veneer runs the
 * whole flow in main: the system browser opens the consent page, main receives the code on a
 * loopback port, checks `state` and PKCE, and keeps the tokens sealed in the system keychain.
 * The plugin never sees a token, a client secret, or a code; it sends requests with an `oauth`
 * entry in `NetRequest.secretHeaders`. Removing the plugin removes its sign-ins.
 */
export interface OAuthApi {
  /**
   * Signs in to `name`. With no client stored (or `newClient`), Veneer first asks the writer for
   * the client ID and secret in its own prompt. Resolves true when signed in, false when the
   * writer cancels or does not finish within five minutes. Rejects `oauth/unknown` for a name the
   * manifest does not declare, and `oauth/failed` (the service's error code, never a token) when
   * the service refuses.
   *
   * @example
   * ```ts
   * if (await api.oauth.signIn('google')) console.log('Signed in to Google')
   * ```
   */
  signIn(name: string, options?: OAuthSignInOptions): Promise<boolean>
  /**
   * Whether the writer has stored a client for `name` and is signed in.
   *
   * @example
   * ```ts
   * const status = await api.oauth.status('google')
   * if (status !== 'signed-in') console.log('Sign in first')
   * ```
   */
  status(name: string): Promise<OAuthStatus>
  /**
   * Signs out: the tokens are deleted (and revoked at the service when the manifest gives a
   * `revokeUrl`). The stored client stays.
   *
   * @example
   * ```ts
   * await api.oauth.signOut('google')
   * ```
   */
  signOut(name: string): Promise<void>
}

/**
 * One `contributes.webSites` entry (0.82.0, AD-5, AD-6): a website the plugin may open in a window
 * of its own. `id` is lowercase-hyphen; `name` is what the writer sees; `domains` is one to ten
 * plain host names (no scheme, port, or path) the window may visit, each with its subdomains;
 * `start` is the https address the window opens on and must be on one of the domains. The writer
 * sees the list in the plugin's details. Anything else a page links to opens in the system browser.
 */
export interface WebSiteContribution {
  id: string
  name: string
  domains: string[]
  start: string
}

/** Why an `api.web` or `api.render` call was refused. */
export const WEB_ERROR = {
  /** The site is not one the plugin's manifest declares in `contributes.webSites`. */
  undeclaredSite: 'web/undeclared-site',
  /** The address is not on one of the site's declared domains (or is not https). */
  undeclaredDomain: 'web/undeclared-domain',
  /** The window could not be opened. */
  failed: 'web/failed'
} as const

/** Why `api.render.tableToPng` refused. */
export const RENDER_ERROR = {
  /** The text is not one markdown table, or is too large. */
  badTable: 'render/bad-table',
  /** The picture could not be drawn. */
  failed: 'render/failed'
} as const

/** The most characters of markdown `api.render.tableToPng` takes. */
export const MAX_TABLE_CHARS = 100_000

/**
 * A website in a window of its own, on a login Veneer keeps (0.82.0, AD-6, AD-11). The site runs
 * with no Node, no preload, and no way to reach Veneer; it has its own store per plugin and site,
 * so the writer signs in once by hand and stays signed in across restarts, and Settings has a
 * Sign out for it. The window carries a slim bar with Back, Reload, and a box to paste a sign-in
 * link. The plugin never sees a cookie or the page.
 */
export interface WebApi {
  /**
   * Opens the declared site's window, or brings it forward when it is open. With `url`, the window
   * goes there (it must be https on one of the site's `domains`); without, it stays where it is, or
   * opens on `start`. Rejects `web/undeclared-site` or `web/undeclared-domain`.
   *
   * @example
   * ```ts
   * // The manifest declares: "webSites": [{ "id": "medium", "name": "Medium", "domains": ["medium.com"], "start": "https://medium.com/" }]
   * await api.web.open('medium', 'https://medium.com/new-story')
   * ```
   */
  open(siteId: string, url?: string): Promise<void>
}

/** Options for `api.render.tableToPng`. */
export interface TableToPngOptions {
  /** Pixels per CSS pixel; 2 (the default) is sharp on a retina screen. */
  scale?: 1 | 2
}

/** What `api.render.tableToPng` draws. */
export interface TableImage {
  /** The picture, as PNG bytes. */
  png: Uint8Array
  /** The picture's size in pixels. */
  width: number
  height: number
  /** The table as plain text (cells joined with " | ", rows with ". "), for the picture's alt text. */
  alt: string
}

/**
 * Pictures drawn in main (0.82.0, AD-6). The plugin gets bytes and saves them itself with
 * `api.vault`, so the one-writer rule holds.
 */
export interface RenderApi {
  /**
   * Draws one markdown table as a PNG in a plain light style, offscreen. Cell markdown is shown as
   * plain text. Rejects `render/bad-table` for text that is not one table.
   *
   * @example
   * ```ts
   * const table = await api.render.tableToPng('| Plan | Price |\n| --- | --- |\n| Free | $0 |')
   * const saved = await api.vault.saveImage(table.png, 'plans-table.png')
   * console.log(saved.link, table.alt)
   * ```
   */
  tableToPng(markdownTable: string, options?: TableToPngOptions): Promise<TableImage>
}

/** A file for the writer to save with `api.export.saveAs` (Story 9.8). */
export interface ExportFile {
  /** The name offered in the dialog, e.g. `My Book.epub`. */
  suggestedName: string
  /** The file's bytes, up to `MAX_NET_BYTES`. */
  data: Uint8Array
  /** File types the dialog offers, e.g. `[{ name: 'EPUB', extensions: ['epub'] }]`. */
  filters?: { name: string; extensions: string[] }[]
}

/**
 * Saving a file the plugin produced, such as an exported EPUB (Story 9.8, AD-6). The writer
 * chooses where in a save dialog, and main writes the bytes: a plugin never names a path.
 */
export interface ExportApi {
  /**
   * Opens the save dialog and writes the file where the writer chooses. Resolves `{ saved: false }`
   * when the writer cancels. Rejects `export/too-large` or `export/write-failed`.
   *
   * @example
   * ```ts
   * const epubBytes = new Uint8Array([0x50, 0x4b])
   * const result = await api.export.saveAs({
   *   suggestedName: 'My Book.epub',
   *   data: epubBytes,
   *   filters: [{ name: 'EPUB', extensions: ['epub'] }]
   * })
   * if (result.saved) console.log(`Saved ${result.name}`)
   * ```
   */
  saveAs(file: ExportFile): Promise<{ saved: boolean; name?: string }>
  /**
   * Draws a PDF from HTML and CSS the plugin built and saves it where the writer chooses (Story
   * 53.8, AD-6). Main renders the page in a hidden window with scripts off and no network, so
   * only the markup, the CSS, and the fonts the request names can draw; the writer picks the
   * place in a save dialog and the plugin never learns a path. Resolves `{ saved: false }` when
   * the writer cancels. Rejects `export/too-large`, `export/write-failed`, or `export/bad-pdf`.
   *
   * @example
   * ```ts
   * const result = await api.export.exportPdf({
   *   html: '<div class="page"><p>FADE IN:</p></div>',
   *   css: '.page { font-family: "Courier Prime", Courier, monospace; font-size: 12pt }',
   *   pageSize: 'letter',
   *   suggestedName: 'My Script.pdf'
   * })
   * if (result.saved) console.log(`Saved ${result.name}`)
   * ```
   */
  exportPdf(request: PdfExport): Promise<{ saved: boolean; name?: string }>
}

/** The most HTML, CSS, and font bytes one `api.export.exportPdf` call takes. */
export const MAX_PDF_BYTES = 32 * 1024 * 1024

/** A font file inside the calling plugin's own folder, loaded for a PDF under `family`. */
export interface PdfFont {
  /** The CSS family name the request's CSS uses. */
  family: string
  /** A `.woff2`, `.woff`, `.ttf`, or `.otf` path inside the plugin's package, e.g. `fonts/mono.woff2`. */
  path: string
  weight?: number | string
  style?: 'normal' | 'italic'
}

/** A PDF for the writer to save with `api.export.exportPdf` (Story 53.8). */
export interface PdfExport {
  /** The page's body markup. Scripts, frames, forms, and anything that reaches the network are dropped. */
  html: string
  /** Style rules for it; `@page` is set by `pageSize` (margins are 0, so lay the paper out yourself). */
  css?: string
  /** The paper: US Letter or A4. */
  pageSize: 'letter' | 'a4'
  /** The name offered in the dialog, e.g. `My Script.pdf`. */
  suggestedName: string
  /** Fonts from the plugin's package; no other font file loads. */
  fonts?: PdfFont[]
}

/** Why an `api.clipboard` call was refused. */
export const CLIPBOARD_ERROR = {
  /** The text or HTML is not a string, or is over `MAX_CLIPBOARD_BYTES`. */
  invalid: 'clipboard/invalid',
  /** `writeImage` was given a path that is not an image inside the open project. */
  badImage: 'clipboard/bad-image',
  /** The system clipboard could not be read or written. */
  failed: 'clipboard/failed'
} as const

/** The most text or HTML `api.clipboard.write` takes, in characters. */
export const MAX_CLIPBOARD_BYTES = 16 * 1024 * 1024

/** What `api.clipboard.write` puts on the clipboard. */
export interface ClipboardContent {
  /** Plain text; always written, and what a paste into a plain editor gets. */
  text: string
  /** Optional HTML for rich targets; `text` is the fallback for everything else. */
  html?: string
}

/** A sound file a plugin bundles (`contributes.sounds`, Story 28.2). */
export interface SoundContribution {
  /** `<pluginId>:<name>`; what `api.sound.play` takes. */
  id: string
  /** A `.ogg`, `.mp3`, or `.wav` file inside the plugin's folder. */
  file: string
}

/** A font file a plugin bundles (`contributes.fonts`, Story 28.3). */
export interface PluginFontContribution {
  /** The family name `PageLook.font` takes. */
  family: string
  /** A `.woff2`, `.woff`, `.ttf`, or `.otf` file inside the plugin's folder. */
  file: string
  weight?: number
  style?: 'normal' | 'italic'
}

/** Options for `api.sound.play` and `api.sound.loop` (Story 28.2). */
export interface SoundOptions {
  /** 0 to 1, default 1; multiplied by the writer's "Sound volume" setting. */
  volume?: number
}

/**
 * The most one-shot sounds one plugin may have playing at once; the oldest is cut (Story 28.2).
 * A plugin's loops are kept apart from this count (Story 48.5).
 */
export const MAX_PLUGIN_SOUNDS = 8

/**
 * Sounds a plugin bundles, played by the kernel (Story 28.2). The files come from the plugin's
 * own folder, never a URL. Nothing plays while the writer's "Allow sounds from plugins" is off.
 */
export interface SoundApi {
  /**
   * Plays one of this plugin's declared sounds once. An undeclared ID throws
   * `plugin/undeclared-contribution`. Silent while the writer turned plugin sounds off; at most
   * `MAX_PLUGIN_SOUNDS` sounds play at once, and the oldest is cut for a new one.
   *
   * @example
   * ```ts
   * api.sound.play('my-plugin:bell', { volume: 0.5 })
   * ```
   */
  play(id: string, options?: SoundOptions): void
  /**
   * Plays a declared sound over and over until the returned Disposable is disposed, the writer
   * turns plugin sounds off, or the plugin is disabled or unloaded.
   *
   * @example
   * ```ts
   * const rain = api.sound.loop('my-plugin:rain', { volume: 0.4 })
   * // later: rain.dispose()
   * ```
   */
  loop(id: string, options?: SoundOptions): Disposable
}

/** A look for the page set with `api.workspace.setPageLook` (Story 28.3). */
export interface PageLook {
  /** A family from this plugin's `contributes.fonts`; applies to the page's body text only. */
  font?: string
  /** A color blended over the page at a fixed 12%, so text contrast stays the theme's. */
  tint?: string
  /** How long the tint takes to change, in milliseconds (0 to 20000, default 0). */
  transitionMs?: number
}

/** What a writer's keystroke in the page was, for `api.editor.onTyping` (Story 28.3). */
export type TypingKind = 'char' | 'enter' | 'delete'

/**
 * How many character widths from the right edge of the text column the caret may sit for
 * `TypingDetail.nearLineEnd` to be true (Story 48.4, 0.65.0): where a typewriter's bell rings.
 *
 * @example
 * ```ts
 * // The host decides; a plugin only reads the flag. This is the distance it uses.
 * const margin = NEAR_LINE_END_CHARS * 10 // pixels, for a 10px-wide character
 * ```
 */
export const NEAR_LINE_END_CHARS = 8

/**
 * What the host knows about a keystroke beyond its kind, the second argument of an
 * `api.editor.onTyping` listener (Story 48.4, 0.65.0). Never carries text.
 *
 * @example
 * ```ts
 * // Ring a bell once per line: again only after the caret has left the line end.
 * let rang = false
 * api.editor.onTyping((kind, detail) => {
 *   if (kind !== 'char') return
 *   if (detail.nearLineEnd && !rang) api.sound.play('my-plugin:bell')
 *   rang = detail.nearLineEnd
 * })
 * ```
 */
export interface TypingDetail {
  /**
   * True for a `char` keystroke after which the caret sits within `NEAR_LINE_END_CHARS` character
   * widths of the right edge of the text column on its visual line (a soft-wrapped line counts as
   * the line it shows on). Always false for `enter` and `delete`, and for a host that cannot
   * measure.
   */
  nearLineEnd: boolean
}

/**
 * The system clipboard (Story 11.2, AD-6). Main reads and writes it; a plugin never touches the
 * clipboard itself.
 */
export interface ClipboardApi {
  /**
   * The clipboard's plain text, or an empty string when it holds none.
   *
   * @example
   * ```ts
   * const text = await api.clipboard.readText()
   * if (/^https?:\/\//.test(text.trim())) console.log('The clipboard holds a link')
   * ```
   */
  readText(): Promise<string>
  /**
   * Replaces the clipboard with plain text, or with HTML that has the plain text as its fallback.
   * Rejects `clipboard/invalid` for a non-string or an oversized value.
   *
   * @example
   * ```ts
   * await api.clipboard.write({ text: 'Chapter one', html: '<h1>Chapter one</h1>' })
   * ```
   */
  write(content: ClipboardContent): Promise<void>
  /**
   * Replaces the clipboard with an image from the open project, by API path (`images/cover.png`).
   * Rejects `clipboard/bad-image` for anything that is not an image inside the project.
   *
   * @example
   * ```ts
   * await api.clipboard.writeImage('images/cover.png')
   * ```
   */
  writeImage(path: string): Promise<void>
  /**
   * Replaces the clipboard with the path of a file or folder in the open project, by API path
   * (`chapters/one.md`). `'full'` is the whole path on disk; `'project'` is the API path itself,
   * relative to the project root with forward slashes. A plugin never sees the folder's real
   * path (AD-6): main resolves it. Rejects `clipboard/invalid` for a path outside the project,
   * and for `'project'` when a loose file is open (it has no project root).
   *
   * @example
   * ```ts
   * await api.clipboard.writePath('chapters/one.md', 'project')
   * ```
   */
  writePath(path: string, form: ClipboardPathForm): Promise<void>
}

/** Which path `api.clipboard.writePath` copies: the full one on disk, or the project-relative one. */
export type ClipboardPathForm = 'full' | 'project'

/** One save point in a project's history (Story 9.13). */
export interface HistoryCommit {
  /** The full commit ID (40 hex characters). */
  id: string
  /** The message's first line. */
  message: string
  /** The rest of the message after the first line and the blank line after it, or `''`. */
  body: string
  author: { name: string; email: string }
  /** When it was made, as an ISO 8601 string. */
  date: string
  /** The commits it follows: none for the first, two for a merge. */
  parents: string[]
}

/** What `api.history.log` lists (Story 9.13). */
export interface HistoryLogOptions {
  /** Only commits that changed this file (an API path). */
  path?: string
  /** Read this branch instead of the current one. */
  branch?: string
  /** At most this many, newest first; default 100, at most `MAX_HISTORY_LOG`. */
  limit?: number
}

/** A branch in the project's history (Story 9.14). */
export interface HistoryBranch {
  name: string
  /** Whether the project's files are on this branch now. */
  current: boolean
  /** Its newest commit, or null for a new repository's branch with no commit yet. */
  commit: string | null
}

/** A named milestone in the project's history (Story 9.14). */
export interface HistoryTag {
  name: string
  /** The commit it names. */
  commit: string
  /** Its message, or `''` for a tag made without one. */
  message: string
}

/** Emitted after `api.history.switchTo` changes the project's files to another branch. */
export interface HistorySwitchedEvent extends VeneerEvent {
  readonly type: 'history:switched'
  readonly branch: string
}

/** A remote the project's history syncs with (Story 9.18). Credentials are never shown. */
export interface HistoryRemote {
  name: string
  url: string
}

/** What `api.history.sync` syncs (Story 9.18). */
export interface HistorySyncOptions {
  /** The remote's name; default `origin`. */
  remote?: string
  /** The branch; default (and only) the current one. */
  branch?: string
  /** A token for the host, read from `api.secrets`; sent as the HTTP Basic password. */
  token?: string
  /** The HTTP Basic user name with the token; default `x-access-token` (GitHub accepts it). */
  username?: string
}

/** What a sync did (Story 9.18). */
export interface HistorySyncResult {
  /** The remote had commits this project did not. */
  fetched: boolean
  /** How they came in: not at all, by fast-forward, or by a merge commit. */
  merged: 'none' | 'fast-forward' | 'merge'
  /** This project's commits went to the remote. */
  pushed: boolean
  /** Nothing moved either way. */
  upToDate: boolean
  /** The merge commit, when `merged` is `merge`; otherwise null. */
  commit: HistoryCommit | null
}

/** The most commits one `api.history.log` call returns. */
export const MAX_HISTORY_LOG = 5000

/**
 * Emitted after Veneer makes a commit for any plugin (`save`, `merge`, `commitOn`), to every
 * plugin, so a history panel can refresh whoever made it.
 */
export interface HistorySavedEvent extends VeneerEvent {
  readonly type: 'history:saved'
  readonly commit: HistoryCommit
}

/**
 * Save points and history for the open project (Story 9.13, AD-20), kept as plain git in the
 * project folder on the writer's own computer, so other git tools (GitWrite, the command line)
 * see the same history. Veneer does the git work itself; the writer needs no git installed.
 * The API uses git's terms (commit, branch); a plugin shows the writer's own words. A loose file
 * has no history: every call rejects `history/no-project`.
 */
export interface HistoryApi {
  /**
   * Whether the open project folder is a git repository (its own `.git`, not a parent's).
   *
   * @example
   * ```ts
   * if (!(await api.history.isRepository())) console.log('No history yet')
   * ```
   */
  isRepository(): Promise<boolean>
  /**
   * Makes the open project a repository, with a `.gitignore` that keeps out only derived
   * files (`.veneer/cache/`, `.DS_Store`). Resolves true when it made one, false when the
   * project already was one (left untouched).
   *
   * @example
   * ```ts
   * const created = await api.history.init()
   * console.log(created ? 'History started' : 'History was already on')
   * ```
   */
  init(): Promise<boolean>
  /**
   * Saves the open document, then commits every change in the project (images and other files
   * too, and deletions) as the writer, with `message`. Resolves with the new commit, or null
   * when nothing changed. `history:saved` follows a commit. Rejects
   * `history/not-a-repository` before `init`.
   *
   * @example
   * ```ts
   * const commit = await api.history.save('Finished chapter three')
   * if (commit !== null) console.log(`Saved ${commit.id.slice(0, 7)}`)
   * ```
   */
  save(message: string): Promise<HistoryCommit | null>
  /**
   * Commits newest first, for the whole project or one file, on the current branch or another.
   * An empty repository lists none. An unknown branch rejects `history/not-found`.
   *
   * @example
   * ```ts
   * const recent = await api.history.log({ path: 'chapters/one.md', limit: 20 })
   * for (const c of recent) console.log(c.date, c.message)
   * ```
   */
  log(options?: HistoryLogOptions): Promise<HistoryCommit[]>
  /**
   * A file's text as of a commit (a full ID, or a unique prefix of at least 4 characters),
   * with `\n` line endings. An unknown commit, or a file that isn't in it, rejects
   * `history/not-found`.
   *
   * @example
   * ```ts
   * const [latest] = await api.history.log({ path: 'chapters/one.md', limit: 1 })
   * const then = await api.history.show(latest.id, 'chapters/one.md')
   * console.log(wordDiff(then, api.editor.getText() ?? '').length)
   * ```
   */
  show(commit: string, path: string): Promise<string>
  /**
   * Every branch, sorted by name, with the current one marked.
   *
   * @example
   * ```ts
   * const current = (await api.history.branches()).find((b) => b.current)
   * console.log(`On ${current?.name ?? 'no branch'}`)
   * ```
   */
  branches(): Promise<HistoryBranch[]>
  /**
   * Makes a branch at the current commit, without switching to it. Names are letters, digits,
   * `.`, `_`, `-`, and `/` between parts. Rejects `history/exists` for a name in use, and
   * `history/invalid` for a bad name or a repository with no commit yet.
   *
   * @example
   * ```ts
   * await api.history.createBranch('ending-b')
   * ```
   */
  createBranch(name: string): Promise<void>
  /**
   * Saves the open document, then changes the project's files to another branch: they change
   * on disk, the page reloads, and `history:switched` follows. Every change must already be in
   * a save point, or it rejects `history/uncommitted` naming the files and changes nothing.
   *
   * @example
   * ```ts
   * await api.history.save('Before trying the other ending')
   * await api.history.switchTo('ending-b')
   * ```
   */
  switchTo(name: string): Promise<void>
  /**
   * Saves the open document, then merges another branch into the current one: a fast-forward
   * or a clean three-way merge, and the files on disk follow. Resolves with the new commit, or
   * null when there was nothing to merge. A conflict rejects `history/conflict` naming the
   * files and changes nothing; uncommitted changes reject `history/uncommitted`.
   *
   * @example
   * ```ts
   * const merged = await api.history.merge('ending-b')
   * console.log(merged === null ? 'Already there' : merged.message)
   * ```
   */
  merge(name: string): Promise<HistoryCommit | null>
  /**
   * Every tag, sorted by name, with the commit it names.
   *
   * @example
   * ```ts
   * for (const tag of await api.history.tags()) console.log(tag.name, tag.commit.slice(0, 7))
   * ```
   */
  tags(): Promise<HistoryTag[]>
  /**
   * Names a commit (the current one by default) as a milestone, with an optional message.
   * Rejects `history/exists` for a name in use.
   *
   * @example
   * ```ts
   * await api.history.createTag('first-draft', undefined, 'Sent to beta readers')
   * ```
   */
  createTag(name: string, commit?: string, message?: string): Promise<void>
  /**
   * Writes a commit onto another branch without switching to it or touching the files: a
   * message-only commit (git's `--allow-empty`), so `allowEmpty: true` is required. `log({
   * branch })` returns its full message, so a plugin can keep structured data in commits, as
   * GitWrite's annotations do.
   *
   * @example
   * ```ts
   * await api.history.createBranch('feedback')
   * const note = await api.history.commitOn(
   *   'feedback',
   *   'Annotation: chapters/one.md\n\ncomment: Tighten this.\n',
   *   { allowEmpty: true }
   * )
   * console.log(note.body)
   * ```
   */
  commitOn(
    branch: string,
    message: string,
    options: { allowEmpty: boolean }
  ): Promise<HistoryCommit>
  /**
   * The project's remotes, with any credentials taken out of the address.
   *
   * @example
   * ```ts
   * const origin = (await api.history.remotes()).find((r) => r.name === 'origin')
   * console.log(origin?.url ?? 'Not connected')
   * ```
   */
  remotes(): Promise<HistoryRemote[]>
  /**
   * Adds or replaces a remote. Only `https://` (or `http://`) addresses: an SSH remote rejects
   * `history/ssh-unsupported`, and an address holding a user or token rejects
   * `history/invalid` (pass the token to `sync` instead).
   *
   * @example
   * ```ts
   * await api.history.setRemote('origin', 'https://github.com/writer/novel.git')
   * ```
   */
  setRemote(name: string, url: string): Promise<void>
  /**
   * Saves the open document, then fetches from the remote, fast-forwards or merges cleanly,
   * and pushes, over HTTPS through Veneer's network rules. The first sync to a host asks the
   * writer in a notice (shared with `api.net.fetch`); a decline sends nothing and rejects
   * `plugin/declined`. A conflict changes nothing and rejects `history/conflict` naming the
   * files; uncommitted changes reject `history/uncommitted`; an SSH remote rejects
   * `history/ssh-unsupported`. Only the current branch syncs.
   *
   * @example
   * ```ts
   * const token = (await api.secrets.get('github-token')) ?? undefined
   * const result = await api.history.sync({ remote: 'origin', token })
   * console.log(result.upToDate ? 'Up to date' : `Pushed: ${result.pushed}`)
   * ```
   */
  sync(options?: HistorySyncOptions): Promise<HistorySyncResult>
}

/** The entry module's exports. */
export interface PluginEntry {
  onload(api: PluginApi): void | Promise<void>
  onunload?(): void | Promise<void>
}

/** Error codes the plugin host uses. */
export const PLUGIN_ERROR = {
  undeclaredContribution: 'plugin/undeclared-contribution',
  duplicateHandler: 'plugin/duplicate-handler',
  unknownCommand: 'plugin/unknown-command',
  noHandler: 'plugin/no-handler',
  /** `api.plugins.manifest` named an ID no plugin or theme has. Added in 0.60.0. */
  unknownPlugin: 'plugin/unknown-plugin',
  unavailable: 'plugin/unavailable',
  failed: 'plugin/failed',
  /** `api.surfaces.setView` got something that isn't a list, tree, DOM, split, form, or diff view. */
  badView: 'plugin/bad-view',
  /** `api.palette.setItems` got something that isn't a list of items. */
  badItems: 'plugin/bad-items',
  /** `api.editor.setMarks` got malformed marks or more than `MAX_MARKS`; the message says which. */
  badMarks: 'plugin/bad-marks',
  /** `api.editor.setTextStyles` got malformed styles or more than `MAX_TEXT_STYLES`; the message says which. */
  badTextStyles: 'plugin/bad-text-styles',
  /** `api.editor.setLineNotes` got malformed notes or more than `MAX_LINE_NOTES`; the message says which. */
  badLineNotes: 'plugin/bad-line-notes',
  /** `runTool` named a tool no live plugin declares. */
  unknownTool: 'plugin/unknown-tool',
  /** A tool handler returned something that isn't a `ToolResult`. */
  badResult: 'plugin/bad-result',
  /** `api.notify` got an empty or over-long message, or a malformed action (Story 9.20). */
  badNotice: 'plugin/bad-notice'
} as const

/** The longest `api.notify` message (one plain sentence) and action label (Story 9.20, AD-21). */
export const MAX_NOTICE_MESSAGE = 200
export const MAX_NOTICE_ACTION_LABEL = 24
/** How many notices one plugin may raise in a minute; the rest are dropped (Story 9.20, AD-21). */
export const NOTICE_LIMIT_PER_MINUTE = 3

/** How often the kernel refreshes a widget (Epic 90, 0.88.0). */
export type WidgetRefresh = 'open' | { minutes: number }

/** The fewest minutes between a widget's timed refreshes. */
export const WIDGET_MINUTES_MIN = 5
/** The most minutes between a widget's timed refreshes (one day). */
export const WIDGET_MINUTES_MAX = 1440

/**
 * One widget: a card of rows in the Widgets panel, drawn by the kernel (AD-4). The package that
 * declares it declares only this entry. Added in 0.88.0.
 *
 * @example
 * // manifest.json: { "id": "slots", "contributes": { "widgets": [{ "id": "slots:board", "title": "Slots", "scope": "project" }] } }
 * const widget: WidgetContribution = { id: 'slots:board', title: 'Slots', scope: 'project', refresh: { minutes: 60 } }
 */
export interface WidgetContribution {
  /** `<pluginId>:<name>`. */
  id: string
  /** The card's title. */
  title: string
  /** `project` widgets stack in the left Widgets panel, `file` widgets in the right one. */
  scope: 'project' | 'file'
  /** `open` (the default) refreshes when the panel opens; `{ minutes }` (5 to 1440) also on a timer while the window is open. */
  refresh?: WidgetRefresh
  /** Project types the widget shows in (any one of them); every project when left out. */
  projectType?: string[]
  /** True when the widget writes to the project; otherwise its writes reject `widget/read-only`. Shown on the trust ask. */
  writes?: boolean
}

/**
 * What a widget's refresh handler is told.
 *
 * @example
 * const context: WidgetRefreshContext = { document: 'notes/today.md' }
 */
export interface WidgetRefreshContext {
  /** The open document's path for a `file` widget; null when none is open or the widget is a `project` one. */
  document: string | null
}

/**
 * The widget side of the API (Epic 90): hand the card its rows, answer a refresh, answer a
 * button, and say something changed. The kernel decides when to refresh; a widget keeps no timers.
 * Rows are `ViewItem`s only, never a `DomView`.
 */
export interface WidgetsApi {
  /**
   * Replaces the card's rows. A `DomView` or a malformed row throws `widget/bad-view`; an id the
   * manifest does not declare throws `widget/undeclared`.
   * @example
   * ```ts
   * api.widgets.setView('slots:board', [{ id: 'h', label: 'Next 14 days', role: 'heading' }])
   * ```
   */
  setView(id: string, rows: ViewItem[]): void
  /**
   * Called when the kernel wants fresh rows: the panel opened, the writer pressed Refresh, a
   * `file` widget's document changed, or the widget's `minutes` passed. Returns a Disposable.
   * @example
   * ```ts
   * api.widgets.onRefresh('slots:board', async ({ document }) => {
   *   api.widgets.setView('slots:board', [{ id: 'd', label: document ?? 'No document' }])
   * })
   * ```
   */
  onRefresh(
    id: string,
    handler: (context: WidgetRefreshContext) => void | Promise<void>
  ): Disposable
  /**
   * Called with the id of a button row the writer pressed on the card. Returns a Disposable.
   * @example
   * ```ts
   * api.widgets.onAction('slots:board', (actionId) => {
   *   if (actionId === 'slots:open') api.widgets.setView('slots:board', [])
   * })
   * ```
   */
  onAction(id: string, handler: (actionId: string) => unknown): Disposable
  /**
   * Tells the writer one plain sentence changed: the kernel draws an in-app notice naming the
   * widget with a Show button, and puts a dot on the Widgets tab until the panel is opened. Shares
   * `NOTICE_LIMIT_PER_MINUTE` and drops the same message from the same widget within an hour.
   * @example
   * ```ts
   * api.widgets.notify('slots:board', 'Two posts are overdue.')
   * ```
   */
  notify(id: string, message: string): void
}

/**
 * Checks the rows handed to `api.widgets.setView` and copies them. Returns null when a row is
 * malformed. Rows are list items; a `DomView` is not accepted.
 *
 * @internal
 */
export function cleanWidgetRows(raw: unknown): ViewItem[] | null {
  if (!Array.isArray(raw)) return null
  const view = cleanSurfaceView({ kind: 'list', items: raw })
  return view !== null && view.kind === 'list' ? view.items : null
}

/** Bounds on a view: only a guard against runaway input. */
export const MAX_VIEW_ITEMS = 20000
export const MAX_VIEW_DEPTH = 32
/** The longest label, detail, empty-state text, or ID the kernel draws; only a runaway guard. */
export const MAX_VIEW_TEXT = 1000

const viewText = (value: unknown): value is string =>
  typeof value === 'string' && value.length <= MAX_VIEW_TEXT

/** A row's marks: `[from, to]` integer pairs with `0 <= from <= to`; null when malformed. */
function marksOf(raw: unknown): [number, number][] | null {
  if (!Array.isArray(raw) || raw.length > MAX_VIEW_TEXT) return null
  const out: [number, number][] = []
  for (const mark of raw) {
    if (!Array.isArray(mark) || mark.length !== 2) return null
    const [from, to] = mark as unknown[]
    if (!Number.isInteger(from) || !Number.isInteger(to)) return null
    if ((from as number) < 0 || (to as number) < (from as number)) return null
    out.push([from as number, to as number])
  }
  return out
}

/** A card label: non-empty text up to 40 characters, and a color of 1 to 6 or none. */
function cardLabelOf(raw: unknown): CardLabel | null {
  if (typeof raw !== 'object' || raw === null) return null
  const r = raw as Record<string, unknown>
  if (typeof r.text !== 'string' || r.text === '' || r.text.length > 40) return null
  if (r.color === undefined) return { text: r.text }
  if (typeof r.color !== 'number' || ![1, 2, 3, 4, 5, 6].includes(r.color)) return null
  return { text: r.text, color: r.color as CardLabel['color'] }
}

/** Card tags: strings up to 40 characters; only the first `MAX_CARD_TAGS` are kept. */
function cardTagsOf(raw: unknown): string[] | null {
  if (!Array.isArray(raw) || raw.length > 50) return null
  const out: string[] = []
  for (const t of raw) {
    if (typeof t !== 'string' || t.length > 40) return null
    if (t !== '') out.push(t)
  }
  return out.slice(0, MAX_CARD_TAGS)
}

function viewItemsOf(raw: unknown, depth: number, count: { n: number }): ViewItem[] | null {
  if (!Array.isArray(raw) || depth > MAX_VIEW_DEPTH) return null
  const out: ViewItem[] = []
  for (const item of raw) {
    if (typeof item !== 'object' || item === null) return null
    const r = item as Record<string, unknown>
    if (typeof r.id !== 'string' || r.id === '' || typeof r.label !== 'string') return null
    if (++count.n > MAX_VIEW_ITEMS) return null
    if (r.group !== undefined && typeof r.group !== 'boolean') return null
    if (r.expanded !== undefined && typeof r.expanded !== 'boolean') return null
    if (r.opens !== undefined && typeof r.opens !== 'boolean') return null
    if (r.keepsPanel !== undefined && typeof r.keepsPanel !== 'boolean') return null
    if (r.hideActions !== undefined && !hiddenIdsOk(r.hideActions)) return null
    if (r.button !== undefined && typeof r.button !== 'boolean') return null
    if (r.meter !== undefined && (typeof r.meter !== 'number' || Number.isNaN(r.meter))) return null
    if (r.kind !== undefined && r.kind !== 'file' && r.kind !== 'image' && r.kind !== 'folder') {
      return null
    }
    if (r.detail !== undefined && !viewText(r.detail)) return null
    if (r.image !== undefined && (typeof r.image !== 'string' || r.image.length > 500)) {
      return null
    }
    if (r.synopsis !== undefined && (typeof r.synopsis !== 'string' || r.synopsis.length > 4000)) {
      return null
    }
    const cardLabel = r.cardLabel === undefined ? undefined : cardLabelOf(r.cardLabel)
    if (cardLabel === null) return null
    const tags = r.tags === undefined ? undefined : cardTagsOf(r.tags)
    if (tags === null) return null
    if (r.editable !== undefined) {
      if (typeof r.editable !== 'object' || r.editable === null) return null
      const e = (r.editable as Record<string, unknown>).synopsis
      if (e !== undefined && typeof e !== 'boolean') return null
    }
    const marks = r.marks === undefined ? undefined : marksOf(r.marks)
    if (marks === null) return null
    if (r.checked !== undefined && typeof r.checked !== 'boolean') return null
    const clean: ViewItem = { id: r.id, label: r.label }
    if (typeof r.checked === 'boolean') clean.checked = r.checked
    if (r.group === true) clean.group = true
    if (typeof r.expanded === 'boolean') clean.expanded = r.expanded
    if (r.kind !== undefined) clean.kind = r.kind as RowKind
    if (r.opens === false) clean.opens = false
    if (r.keepsPanel === true) clean.keepsPanel = true
    if (r.button === true) clean.button = true
    // Row roles (0.81.0): an unknown role is dropped, not an error; a role row opens only when it says so.
    if (typeof r.role === 'string' && (VIEW_ITEM_ROLES as readonly string[]).includes(r.role)) {
      clean.role = r.role as ViewItemRole
      if (r.opens === true) clean.opens = true
    }
    if (typeof r.section === 'string' && r.section !== '' && r.section.length <= 200) {
      clean.section = r.section
    }
    if (r.button === true && r.inline === true) {
      clean.inline = true
      if (r.primary === true) clean.primary = true
    }
    // A second opinion offer (0.98.0): the kernel draws the button and owns the press; a bad offer is dropped.
    const offer = secondOpinionOf(r.secondOpinion)
    if (offer !== null) {
      clean.secondOpinion = offer
      clean.button = true
      clean.label = SECOND_OPINION_LABEL
      clean.keepsPanel = true
      delete clean.group
      delete clean.children
      delete clean.role
      delete clean.opens
    }
    if (typeof r.meter === 'number') clean.meter = Math.min(1, Math.max(0, r.meter))
    if (Array.isArray(r.hideActions) && r.hideActions.length > 0) {
      clean.hideActions = [...(r.hideActions as string[])]
    }
    if (typeof r.detail === 'string') clean.detail = r.detail
    if (typeof r.image === 'string' && r.image !== '') clean.image = r.image
    if (marks !== undefined) clean.marks = marks
    if (typeof r.synopsis === 'string' && r.synopsis !== '') clean.synopsis = r.synopsis
    if (cardLabel !== undefined) clean.cardLabel = cardLabel
    if (tags !== undefined && tags.length > 0) clean.tags = tags
    if ((r.editable as { synopsis?: boolean } | undefined)?.synopsis === true) {
      clean.editable = { synopsis: true }
    }
    if (r.depth !== undefined) {
      if (typeof r.depth !== 'number' || Number.isNaN(r.depth)) return null
      const level = Math.min(MAX_LIST_DEPTH, Math.max(0, Math.trunc(r.depth)))
      if (level > 0) clean.depth = level
    }
    if (r.children !== undefined) {
      const children = viewItemsOf(r.children, depth + 1, count)
      if (children === null) return null
      clean.children = children
    }
    out.push(clean)
  }
  return out
}

/** The label the kernel draws on a row that carries a `secondOpinion` offer. */
export const SECOND_OPINION_LABEL = 'Second opinion'

/** The most text of an offer's work, ask, and context. */
export const SECOND_OPINION_MAX = { work: 30000, request: 2000, context: 6000 } as const

function secondOpinionOf(raw: unknown): SecondOpinionOffer | null {
  if (typeof raw !== 'object' || raw === null) return null
  const r = raw as Record<string, unknown>
  if (typeof r.work !== 'string' || r.work.trim() === '') return null
  if (typeof r.request !== 'string') return null
  if (r.context !== undefined && typeof r.context !== 'string') return null
  const offer: SecondOpinionOffer = {
    request: r.request.slice(0, SECOND_OPINION_MAX.request),
    work: r.work.slice(0, SECOND_OPINION_MAX.work)
  }
  if (typeof r.context === 'string' && r.context !== '') {
    offer.context = r.context.slice(0, SECOND_OPINION_MAX.context)
  }
  return offer
}

/** A list of row action IDs a view hides (at most 100, each short text). */
function hiddenIdsOk(raw: unknown): boolean {
  return Array.isArray(raw) && raw.length <= 100 && raw.every((id) => viewText(id) && id !== '')
}

function emptyStateOf(raw: unknown): ViewEmptyState | null {
  if (typeof raw !== 'object' || raw === null) return null
  const r = raw as Record<string, unknown>
  if (!viewText(r.text)) return null
  if (r.action === undefined) return { text: r.text }
  if (typeof r.action !== 'object' || r.action === null) return null
  const a = r.action as Record<string, unknown>
  if (!viewText(a.id) || a.id === '' || !viewText(a.label) || a.label === '') return null
  return { text: r.text, action: { id: a.id, label: a.label } }
}

const FORM_FIELD_TYPES: readonly string[] = [
  'text',
  'longtext',
  'number',
  'date',
  'choice',
  'tags',
  'toggle',
  'document',
  'checklist'
]

/** The most fields one form may have. */
const MAX_FORM_FIELDS = 100
const MAX_DIFF_SEGMENTS = 20000

function formValueOk(
  type: string,
  value: unknown,
  options: { value: string }[] | undefined
): boolean {
  switch (type) {
    case 'number':
      return value === null || (typeof value === 'number' && Number.isFinite(value))
    case 'tags':
    case 'checklist':
      return Array.isArray(value) && value.every((t) => viewText(t))
    case 'toggle':
      return typeof value === 'boolean'
    case 'document':
      return value === null || viewText(value)
    case 'choice':
      return viewText(value) && (value === '' || (options ?? []).some((o) => o.value === value))
    default:
      return viewText(value)
  }
}

function cleanFormView(v: Record<string, unknown>): FormView | null {
  if (!Array.isArray(v.fields) || v.fields.length > MAX_FORM_FIELDS) return null
  const ids = new Set<string>()
  const fields: FormField[] = []
  for (const raw of v.fields) {
    if (typeof raw !== 'object' || raw === null) return null
    const f = raw as Record<string, unknown>
    if (!viewText(f.id) || f.id === '' || ids.has(f.id)) return null
    ids.add(f.id)
    if (typeof f.type !== 'string' || !FORM_FIELD_TYPES.includes(f.type)) return null
    if (!viewText(f.label)) return null
    let options: { value: string; label: string }[] | undefined
    if (f.options !== undefined) {
      if (!Array.isArray(f.options)) return null
      options = []
      for (const o of f.options) {
        if (typeof o !== 'object' || o === null) return null
        const ov = o as Record<string, unknown>
        if (!viewText(ov.value) || !viewText(ov.label)) return null
        options.push({ value: ov.value, label: ov.label })
      }
    }
    if (f.type === 'choice' && options === undefined) return null
    if (!formValueOk(f.type, f.value, options)) return null
    const clean: FormField = {
      id: f.id,
      type: f.type as FormFieldType,
      label: f.label,
      value: Array.isArray(f.value) ? [...(f.value as string[])] : (f.value as FormValue)
    }
    for (const key of ['hint', 'error', 'placeholder', 'hintAction'] as const) {
      const text = f[key]
      if (text === undefined) continue
      if (!viewText(text)) return null
      if (text !== '') clean[key] = text
    }
    if (options !== undefined) clean.options = options
    if (f.type === 'checklist') {
      const items: ChecklistItem[] = []
      const seen = new Set<string>()
      const raws = f.items === undefined ? [] : f.items
      if (!Array.isArray(raws)) return null
      if (raws.length > MAX_CHECKLIST_ITEMS) {
        const cut = `Showing the first ${MAX_CHECKLIST_ITEMS.toLocaleString('en-US')} of ${raws.length.toLocaleString('en-US')}.`
        clean.hint = clean.hint === undefined ? cut : `${clean.hint} ${cut}`
      }
      for (const rawItem of raws.slice(0, MAX_CHECKLIST_ITEMS)) {
        if (typeof rawItem !== 'object' || rawItem === null) return null
        const it = rawItem as Record<string, unknown>
        if (!viewText(it.value) || !viewText(it.label) || seen.has(it.value)) return null
        seen.add(it.value)
        const item: ChecklistItem = { value: it.value, label: it.label }
        for (const key of ['group', 'detail'] as const) {
          const text = it[key]
          if (text === undefined) continue
          if (!viewText(text)) return null
          if (text !== '') item[key] = text
        }
        items.push(item)
      }
      clean.items = items
      // A ticked value no item has is dropped, as a stale pick.
      clean.value = (clean.value as string[]).filter((v) => seen.has(v))
      if (f.open !== undefined) {
        if (!Array.isArray(f.open) || !f.open.every((g) => viewText(g))) return null
        clean.open = [...(f.open as string[])]
      }
    }
    if (f.action !== undefined) {
      if (typeof f.action !== 'object' || f.action === null) return null
      const a = f.action as Record<string, unknown>
      if (!viewText(a.id) || a.id === '' || !viewText(a.label) || a.label === '') return null
      clean.action = { id: a.id, label: a.label }
    }
    if (f.suggestions !== undefined) {
      // Suggestions that don't fit are left out; the field itself still draws (Story 51.2).
      try {
        const values = cleanFieldSuggestions(f.suggestions)
        if (values.length > 0) clean.suggestions = values
      } catch {
        // dropped
      }
    }
    fields.push(clean)
  }
  const form: FormView = { kind: 'form', fields }
  if (v.submitLabel !== undefined) {
    if (!viewText(v.submitLabel)) return null
    if (v.submitLabel !== '') form.submitLabel = v.submitLabel
  }
  if (v.note !== undefined) {
    if (!viewText(v.note)) return null
    form.note = v.note
  }
  if (v.noteAction !== undefined) {
    const a = v.noteAction as Record<string, unknown> | null
    if (
      typeof a !== 'object' ||
      a === null ||
      !viewText(a.id) ||
      a.id === '' ||
      !viewText(a.label) ||
      a.label === ''
    ) {
      return null
    }
    form.noteAction = { id: a.id, label: a.label }
  }
  return form
}

const MAX_READ_SECTIONS = 500
const MAX_READ_CHARS = 3_000_000

function cleanReadView(v: Record<string, unknown>): ReadView | null {
  if (!Array.isArray(v.sections) || v.sections.length > MAX_READ_SECTIONS) return null
  const sections: ReadSection[] = []
  const ids = new Set<string>()
  let chars = 0
  for (const raw of v.sections) {
    if (typeof raw !== 'object' || raw === null) return null
    const sec = raw as Record<string, unknown>
    if (!viewText(sec.id) || sec.id === '' || ids.has(sec.id)) return null
    ids.add(sec.id)
    if (typeof sec.markdown !== 'string') return null
    chars += sec.markdown.length
    if (chars > MAX_READ_CHARS) return null
    const clean: ReadSection = { id: sec.id, markdown: sec.markdown }
    if (sec.title !== undefined) {
      if (!viewText(sec.title)) return null
      if (sec.title !== '') clean.title = sec.title
    }
    sections.push(clean)
  }
  return { kind: 'read', sections }
}

function cleanPrompterView(v: Record<string, unknown>): PrompterView | null {
  if (!Array.isArray(v.blocks) || v.blocks.length > MAX_PROMPTER_BLOCKS) return null
  const wpm = v.wordsPerMinute
  if (typeof wpm !== 'number' || !Number.isFinite(wpm)) return null
  if (wpm < PROMPTER_WPM.min || wpm > PROMPTER_WPM.max) return null
  const blocks: PrompterBlock[] = []
  const ids = new Set<string>()
  let chars = 0
  for (const raw of v.blocks) {
    if (typeof raw !== 'object' || raw === null) return null
    const b = raw as Record<string, unknown>
    if (!viewText(b.id) || b.id === '' || ids.has(b.id)) return null
    ids.add(b.id)
    if (typeof b.text !== 'string') return null
    chars += b.text.length
    if (chars > MAX_PROMPTER_CHARS) return null
    const clean: PrompterBlock = { id: b.id, text: b.text }
    if (b.label !== undefined) {
      if (!viewText(b.label)) return null
      if (b.label !== '') clean.label = b.label
    }
    blocks.push(clean)
  }
  const view: PrompterView = { kind: 'prompter', blocks, wordsPerMinute: Math.round(wpm) }
  if (v.startAt !== undefined) {
    if (typeof v.startAt !== 'string' || !ids.has(v.startAt)) return null
    view.startAt = v.startAt
  }
  return view
}

function cleanDiffView(v: Record<string, unknown>): DiffView | null {
  if (!Array.isArray(v.segments) || v.segments.length > MAX_DIFF_SEGMENTS) return null
  const segments: DiffSegment[] = []
  for (const raw of v.segments) {
    if (typeof raw !== 'object' || raw === null) return null
    const seg = raw as Record<string, unknown>
    if (seg.kind !== 'equal' && seg.kind !== 'insert' && seg.kind !== 'delete') return null
    if (typeof seg.text !== 'string') return null
    const clean: DiffSegment = { kind: seg.kind, text: seg.text }
    if (seg.id !== undefined) {
      if (!viewText(seg.id)) return null
      if (seg.id !== '' && seg.kind !== 'equal') clean.id = seg.id
    }
    segments.push(clean)
  }
  const diff: DiffView = { kind: 'diff', segments }
  if (v.note !== undefined) {
    if (!viewText(v.note)) return null
    diff.note = v.note
  }
  return diff
}

/**
 * Checks a header handed to `api.surfaces.setHeader` and copies it (Story 87.1). Returns null
 * when it is malformed: a title of 1 to 120 characters, a detail of at most 120, a switch of 2 to
 * 4 options whose `value` is one of them, at most 4 actions, and unique IDs throughout.
 *
 * @internal
 */
export function cleanSurfaceHeader(raw: unknown): SurfaceHeader | null {
  if (typeof raw !== 'object' || raw === null) return null
  const h = raw as Record<string, unknown>
  if (typeof h.title !== 'string' || h.title.trim() === '' || h.title.length > 120) return null
  const out: SurfaceHeader = { title: h.title }
  const ids = new Set<string>()
  const label = (v: unknown): v is string =>
    typeof v === 'string' && v.trim() !== '' && v.length <= 60
  const id = (v: unknown): v is string =>
    typeof v === 'string' && v !== '' && v.length <= 80 && !ids.has(v)
  if (h.detail !== undefined) {
    if (typeof h.detail !== 'string' || h.detail.length > 120) return null
    out.detail = h.detail
  }
  if (h.switch !== undefined) {
    const sw = h.switch as Record<string, unknown> | null
    if (typeof sw !== 'object' || sw === null) return null
    if (!Array.isArray(sw.options) || sw.options.length < 2 || sw.options.length > 4) return null
    const options: { id: string; label: string }[] = []
    for (const o of sw.options) {
      const opt = o as Record<string, unknown> | null
      if (typeof opt !== 'object' || opt === null || !id(opt.id) || !label(opt.label)) return null
      ids.add(opt.id)
      options.push({ id: opt.id, label: opt.label })
    }
    if (typeof sw.value !== 'string' || !options.some((o) => o.id === sw.value)) return null
    out.switch = { options, value: sw.value }
  }
  if (h.actions !== undefined) {
    if (!Array.isArray(h.actions) || h.actions.length > 4) return null
    const actions: { id: string; label: string; icon?: string }[] = []
    for (const a of h.actions) {
      const act = a as Record<string, unknown> | null
      if (typeof act !== 'object' || act === null || !id(act.id) || !label(act.label)) return null
      ids.add(act.id)
      const entry: { id: string; label: string; icon?: string } = { id: act.id, label: act.label }
      if (act.icon !== undefined) {
        if (typeof act.icon !== 'string' || act.icon === '' || act.icon.length > 40) return null
        entry.icon = act.icon
      }
      actions.push(entry)
    }
    out.actions = actions
  }
  return out
}

/**
 * Checks a view handed to `api.surfaces.setView` and copies it, so later mutation by the plugin
 * changes nothing. Returns null when it is malformed. A DOM view is returned as given.
 *
 * @internal
 */
export function cleanSurfaceView(raw: unknown): SurfaceView | null {
  if (typeof raw !== 'object' || raw === null) return null
  const v = raw as Record<string, unknown>
  if (v.kind === 'dom') {
    if (typeof v.mount !== 'function') return null
    for (const key of ['filter', 'move', 'activate'] as const) {
      if (v[key] !== undefined && typeof v[key] !== 'function') return null
    }
    return raw as DomView
  }
  if (v.kind === 'form') return cleanFormView(v)
  if (v.kind === 'diff') return cleanDiffView(v)
  if (v.kind === 'read') return cleanReadView(v)
  if (v.kind === 'prompter') return cleanPrompterView(v)
  if (v.kind === 'split') {
    const list = cleanSurfaceView(v.list)
    const detail = cleanSurfaceView(v.detail)
    if (list === null || detail === null || list.kind === 'dom' || list.kind === 'split') {
      return null
    }
    if (
      list.kind === 'form' ||
      list.kind === 'diff' ||
      list.kind === 'read' ||
      list.kind === 'prompter' ||
      detail.kind === 'prompter' ||
      detail.kind === 'split'
    ) {
      return null
    }
    return { kind: 'split', list, detail }
  }
  if (v.kind !== 'list' && v.kind !== 'tree') return null
  const items = viewItemsOf(v.items, 0, { n: 0 })
  if (items === null) return null
  if (v.selectedId !== undefined && typeof v.selectedId !== 'string') return null
  const view: ItemsView = { kind: v.kind, items }
  if (typeof v.selectedId === 'string') view.selectedId = v.selectedId
  if (v.layout !== undefined && v.layout !== 'rows' && v.layout !== 'cards') return null
  if (v.layout === 'cards') view.layout = 'cards'
  if (v.cardsWhenNarrow !== undefined && typeof v.cardsWhenNarrow !== 'boolean') return null
  if (v.cardsWhenNarrow === true && v.layout === 'cards') view.cardsWhenNarrow = true
  if (v.reorderable !== undefined && typeof v.reorderable !== 'boolean') return null
  if (v.reorderable === true) view.reorderable = true
  if (v.rootHideActions !== undefined && !hiddenIdsOk(v.rootHideActions)) return null
  if (Array.isArray(v.rootHideActions) && v.rootHideActions.length > 0) {
    view.rootHideActions = [...(v.rootHideActions as string[])]
  }
  if (v.empty !== undefined) {
    const empty = emptyStateOf(v.empty)
    if (empty === null) return null
    view.empty = empty
  }
  if (v.input !== undefined) {
    if (typeof v.input !== 'object' || v.input === null) return null
    const i = v.input as Record<string, unknown>
    if (!viewText(i.placeholder) || !viewText(i.value)) return null
    view.input = { placeholder: i.placeholder, value: i.value }
  }
  if (v.note !== undefined) {
    if (!viewText(v.note)) return null
    view.note = v.note
  }
  if (v.noteAction !== undefined) {
    const a = v.noteAction as Record<string, unknown> | null
    if (
      typeof a !== 'object' ||
      a === null ||
      !viewText(a.id) ||
      a.id === '' ||
      !viewText(a.label) ||
      a.label === ''
    ) {
      return null
    }
    view.noteAction = { id: a.id, label: a.label }
  }
  return view
}

/**
 * Checks items handed to `api.palette.setItems` and copies them (at most `MAX_VIEW_ITEMS`).
 * Returns null when they are malformed.
 *
 * @internal
 */
export function cleanPaletteItems(raw: unknown): PaletteItem[] | null {
  if (!Array.isArray(raw) || raw.length > MAX_VIEW_ITEMS) return null
  const out: PaletteItem[] = []
  for (const item of raw) {
    if (typeof item !== 'object' || item === null) return null
    const r = item as Record<string, unknown>
    if (!viewText(r.id) || r.id === '' || !viewText(r.label)) return null
    if (r.detail !== undefined && !viewText(r.detail)) return null
    out.push(
      r.detail === undefined
        ? { id: r.id, label: r.label }
        : { id: r.id, label: r.label, detail: r.detail }
    )
  }
  return out
}

/** Error codes for the editor slot. */
export const EDITOR_ERROR = {
  hostTaken: 'editor/host-taken',
  badChange: 'editor/bad-change',
  unavailable: 'editor/unavailable'
} as const

/** Error codes from `api.workspace.createFromTemplate` (Epic 20). */
export const WORKSPACE_ERROR = {
  /** The writer cancelled the title question. */
  cancelled: 'workspace/cancelled',
  /** The open project's type has no template with that ID. */
  noTemplate: 'workspace/no-template',
  /** `createFromTemplate` got a `date` that is not an ISO date naming a real day (0.55.0). */
  badDate: 'workspace/bad-date',
  /** `setPageLook` named a font the plugin does not declare, or a color that is not one (0.55.0). */
  badLook: 'workspace/bad-look',
  /** `createFromTemplate` got a `pattern` that is not a safe `.md` name pattern (0.55.0). */
  badPattern: 'workspace/bad-pattern',
  /** `setFieldSuggestions` got something that is not a short list of short strings (0.68.0). */
  badSuggestions: 'workspace/bad-suggestions'
} as const

/** Vault error codes a plugin can see from `api.vault` (AD-6, AD-8). */
export const VAULT_ERROR = {
  outOfScope: 'vault/out-of-scope',
  /** `setOrder` in a loose file: there is no project to keep an order in (Epic 46). */
  noProject: 'vault/no-project',
  readFailed: 'vault/read-failed',
  writeFailed: 'vault/write-failed',
  unknownDocument: 'vault/unknown-document',
  /** The snapshot id is not a snapshot of that document (Story 3.4). */
  badSnapshot: 'vault/bad-snapshot',
  readOnly: 'vault/read-only',
  renameFailed: 'vault/rename-failed',
  /** `create`, `createFolder`, `rename`: something already has that name (Story 2.8). */
  exists: 'vault/exists',
  /** The file changed between the read and the write. */
  changed: 'vault/changed',
  /** The file is open in the editor, which owns it (AD-8). */
  documentOpen: 'vault/document-open',
  /** `saveImage`: the bytes aren't a PNG, JPEG, GIF, WebP, or SVG (FR-62). */
  notImage: 'vault/not-image',
  /** `saveImage`: more than `MAX_IMAGE_BYTES`. */
  tooLarge: 'vault/too-large',
  /** `saveImage`: the project's `imageFolder` is absolute or leads outside the project. */
  badImageFolder: 'vault/bad-image-folder',
  /** `search`: a newer search started before this one finished (Story 2.10). */
  superseded: 'vault/superseded'
} as const

/** Error codes for `api.projects` and a project summary (Epic 94, 0.91.0). */
export const PROJECTS_ERROR = {
  /** A path that leaves the project's folder (`..`, absolute) or that is not a readable kind of file. */
  outside: 'projects/outside',
  /** An id that is not in the writer's list. */
  unknown: 'projects/unknown',
  /** A summary id the manifest does not declare. */
  undeclared: 'projects/undeclared',
  /** A summary that is not the plain data `ProjectSummary` describes. */
  badSummary: 'projects/bad-summary',
  /** The per-run cap on files read was reached. */
  tooMany: 'projects/too-many',
  /** A file that cannot be read: too large, a kind the reader does not read, or gone. */
  unreadable: 'projects/unreadable',
  /** A value `update` or `search` does not accept. */
  badValue: 'projects/bad-value',
  /** A `search` that its `signal` stopped (0.95.0). */
  canceled: 'projects/canceled'
} as const

/** `api.projects.search` returns at most this many matches in all, whatever `limit` asks for (0.95.0). */
export const MAX_PROJECT_SEARCH_MATCHES = 200
/** The most projects one `api.projects.search` call may name (0.95.0). */
export const MAX_PROJECT_SEARCH_IDS = 50

/** The largest file the project reader returns, in bytes. */
export const PROJECT_READER_MAX_BYTES = 1024 * 1024
/** The most files one summary run may read; past it the summary is marked `partial`. */
export const PROJECT_READER_MAX_FILES = 2000
/** How long one project's summary may run before the kernel gives up on it, in milliseconds. */
export const PROJECT_SUMMARY_TIMEOUT_MS = 10_000
/** The most documents the generic count walks in one project; past it the count shows "20,000+". */
export const PROJECT_COUNT_CAP = 20_000
/** The most characters in a group name. */
export const PROJECT_GROUP_MAX = 60

/**
 * One summary a plugin offers: which project types it summarizes. The handler is attached with
 * `api.projects.registerSummary`. Added in 0.91.0.
 *
 * @example
 * // manifest.json: { "contributes": { "projectSummaries": [{ "id": "my-plugin:summary", "projectType": "my-plugin/notes" }] } }
 * const summary: ProjectSummaryContribution = { id: 'my-plugin:summary', projectType: 'my-plugin/notes' }
 */
export interface ProjectSummaryContribution {
  /** `<pluginId>:<name>`. */
  id: string
  /** The project type id (or several) this summary is for; a project whose type extends it is included. */
  projectType: string | string[]
}

/**
 * One project in the writer's list. A plugin sees the folder's name, never its path.
 *
 * @example
 * const entry: ProjectListEntry = { id: 'p1', name: 'Pepper', folderName: 'pepper-client', type: 'freelance/freelance-agency', typeTitle: 'Freelance (agency)', group: null, color: null, missing: false, isCurrent: true }
 */
export interface ProjectListEntry {
  /** An opaque id, stable while the project stays in the list. */
  id: string
  /** The project's own name when it has one in its project settings, else the folder's name. */
  name: string
  /** The folder's own name (its last path part, never a path), so a list can show it beside a project name (0.98.0). */
  folderName: string
  /** The project type id from the project's own `.veneer/project.json`; null for a folder with none. */
  type: string | null
  /** The type's name when a plugin that is on offers it, else the id; null with no type. */
  typeTitle: string | null
  /** The writer's own group for the project; null when none. */
  group: string | null
  /** The writer's color, a card label color number 1 to 6; null when none. */
  color: number | null
  /** True when the folder is gone. */
  missing: boolean
  /** True for the project open in this window. */
  isCurrent: boolean
}

/**
 * A recent folder that is not in the list yet, offered by `addFromRecent`. The id is only good
 * for `addRecent`, which is how a plugin names a folder without ever holding its path.
 *
 * @example
 * const candidate: RecentCandidate = { id: 'rc-1', name: 'Notes' }
 */
export interface RecentCandidate {
  id: string
  /** The folder's name. */
  name: string
}

/** What a writer may change on a listed project. `null` clears it. */
export interface ProjectUpdate {
  group?: string | null
  color?: number | null
}

/** A file or folder the project reader lists: files only, with `/` separators, relative to the project. */
export interface ProjectReaderEntry {
  path: string
  /** Size in bytes. */
  size: number
  /** Modified time, ms since the epoch. */
  modified: number
}

/** What `ProjectReader.query` accepts: the frontmatter and tag part of `VaultQuery`. */
export interface ProjectReaderQuery {
  frontmatter?: Record<string, VaultQueryValue>
  tag?: string
  limit?: number
}

/**
 * A read-only view of one listed project's folder, handed to a summary handler. It cannot write,
 * watch, or leave the folder: `..` and absolute paths reject `projects/outside`. Hidden
 * folders, links, and `node_modules` are never listed or read. Each file read is capped at
 * `PROJECT_READER_MAX_BYTES`, and a run reads at most `PROJECT_READER_MAX_FILES` files.
 */
export interface ProjectReader {
  /**
   * Every readable file in the project, sorted by path. Listing does not
   * count against the read cap.
   * @example
   * ```ts
   * const logs = (await reader.list()).filter((f) => f.path.endsWith('log.csv'))
   * ```
   */
  list(): Promise<ProjectReaderEntry[]>
  /**
   * A markdown, text, CSV, JSON, or YAML file's text, with `\n` line endings. A path outside the
   * project rejects `projects/outside`; one that is too large or gone rejects `projects/unreadable`.
   * @example
   * ```ts
   * const csv = await reader.read('invoices/ledger.csv')
   * ```
   */
  read(path: string): Promise<string>
  /**
   * Markdown files whose frontmatter or tags match, as `api.vault.query` answers for the open project.
   * @example
   * ```ts
   * const { results } = await reader.query({ frontmatter: { status: 'open' } })
   * ```
   */
  query(query: ProjectReaderQuery): Promise<VaultQueryResult>
}

/** The unit of a summary figure. */
export type ProjectFigureUnit = 'money' | 'hours' | 'words' | 'count' | 'days' | 'rate'

/** One number on a project's card. */
export interface ProjectFigure {
  label: string
  value: number
  unit: ProjectFigureUnit
}

/** One series of numbers by month, for the dashboard's month table and chart. */
export interface ProjectMonthSeries {
  /** What the series is: a payer or a measure. */
  series: string
  /** Numbers by `YYYY-MM`. */
  values: Record<string, number>
  unit: ProjectFigureUnit
}

/** One dated item in a summary: an assignment that is due. */
export interface ProjectDue {
  title: string
  /** `YYYY-MM-DD`. */
  due: string
  /** A sub-group such as an end client. */
  group?: string
  /** A path in that project to open. */
  open: string
}

/**
 * What a plugin says about one project: plain data the kernel draws (AD-4).
 *
 * @example
 * const summary: ProjectSummary = { figures: [{ label: 'Entries', value: 12, unit: 'count' }] }
 */
export interface ProjectSummary {
  figures: ProjectFigure[]
  months?: ProjectMonthSeries[]
  due?: ProjectDue[]
  /** True when the plugin could not look at everything (a read cap, a row it could not read). */
  partial?: boolean
}

/** What a summary handler is told besides the reader. */
export interface ProjectSummaryContext {
  /** Today, `YYYY-MM-DD`, in the writer's time zone. */
  today: string
}

/**
 * The generic numbers every listed project shows (Epic 94): counted by main with the vault's walk
 * rules, never by a plugin.
 *
 * @example
 * const counts: ProjectCounts = { documents: 12, words: 30400, lastEdited: 1767225600000, capped: false }
 */
export interface ProjectCounts {
  /** Markdown files. */
  documents: number
  words: number
  /** The newest file's modified time, ms since the epoch; null with no files. */
  lastEdited: number | null
  /** True when the walk stopped at `PROJECT_COUNT_CAP`: show "20,000+". */
  capped: boolean
}

/**
 * What one summary came to for one project: the plugin's data, or a note saying why there is none.
 *
 * @example
 * const item: ProjectReportItem = { summaryId: 'freelance:summary', pluginId: 'freelance', pluginName: 'Freelance', summary: null, note: "Couldn't summarize (Freelance)" }
 */
export interface ProjectReportItem {
  summaryId: string
  pluginId: string
  pluginName: string
  /** The summary, cleaned by the kernel; null when it failed. */
  summary: ProjectSummary | null
  /** "Couldn't summarize" naming the plugin when there is no summary. */
  note: string | null
}

/**
 * One listed project with its generic counts and every summary that ran for it (Epic 94).
 *
 * @example
 * const report: ProjectReport = { project: { id: 'p1', name: 'Pepper', type: null, typeTitle: null, group: null, color: null, missing: false, isCurrent: false }, counts: null, items: [] }
 */
export interface ProjectReport {
  project: ProjectListEntry
  /** Null when the folder is gone or could not be counted. */
  counts: ProjectCounts | null
  items: ProjectReportItem[]
}

/** Options for `api.projects.search` (0.95.0). */
export interface ProjectSearchOptions {
  /** Fewer matches than `MAX_PROJECT_SEARCH_MATCHES`; never more. */
  limit?: number
  /** Aborting it ends the search; the call rejects `projects/canceled`. */
  signal?: AbortSignal
}

/**
 * One hit of `api.projects.search` (0.95.0): a line of a saved file in one listed project. `path`
 * is relative to that project's folder, with `/` separators. `excerpt` is the hit's line, cut
 * around the hit and stripped of leading whitespace; `marks` are the hit's offsets within it.
 */
export interface ProjectSearchHit {
  projectId: string
  projectName: string
  path: string
  /** One-based. */
  line: number
  excerpt: string
  marks: [number, number][]
}

/** Options for `api.projects.open` (0.95.0 adds `file`). */
export interface ProjectOpenOptions {
  /** Open in a new window; a window that already has the project comes forward instead. */
  newWindow?: boolean
  /** Also open this document of the project (a path as `ProjectSearchHit.path` gives it). */
  file?: string
}

/**
 * The writer's list of projects (Epic 94), kept in the app, never in a project. A plugin sees
 * names and ids, never paths; main shows every folder picker and opens every folder. The list
 * names the writer's projects, so the manifest must say `needs: ["projects"]` (the install
 * warning shows it as "See and change your list of projects"); without it each call rejects
 * `projects/undeclared`. `registerSummary` needs no such word: its handler is only handed a
 * read-only reader on one project.
 */
export interface ProjectsApi {
  /**
   * The listed projects, in the writer's order.
   * @example
   * ```ts
   * const all = await api.projects.list()
   * ```
   */
  list(): Promise<ProjectListEntry[]>
  /**
   * Shows the folder picker and lists the folder chosen; null when canceled.
   * @example
   * ```ts
   * const added = await api.projects.add()
   * ```
   */
  add(): Promise<ProjectListEntry | null>
  /**
   * Lists the project open in this window; null when the window has none.
   * @example
   * ```ts
   * await api.projects.addCurrent()
   * ```
   */
  addCurrent(): Promise<ProjectListEntry | null>
  /**
   * The recent folders that are not listed yet.
   * @example
   * ```ts
   * const candidates = await api.projects.addFromRecent()
   * ```
   */
  addFromRecent(): Promise<RecentCandidate[]>
  /**
   * Lists one of the folders `addFromRecent` offered; null when it is gone or already listed.
   * @example
   * ```ts
   * const [first] = await api.projects.addFromRecent()
   * if (first !== undefined) await api.projects.addRecent(first.id)
   * ```
   */
  addRecent(candidateId: string): Promise<ProjectListEntry | null>
  /**
   * Takes a project off the list. The folder itself is never touched.
   * @example
   * ```ts
   * await api.projects.remove('p1')
   * ```
   */
  remove(id: string): Promise<void>
  /**
   * Sets or clears a project's group or color. An unknown id rejects `projects/unknown`.
   * @example
   * ```ts
   * await api.projects.update('p1', { group: 'Clients', color: 2 })
   * ```
   */
  update(id: string, patch: ProjectUpdate): Promise<ProjectListEntry>
  /**
   * Opens a listed project in this window, or in a new one. With `file`, that document of the
   * project opens too (a path that leaves the project rejects `projects/outside`).
   * @example
   * ```ts
   * await api.projects.open('p1', { newWindow: true })
   * ```
   */
  open(id: string, options?: ProjectOpenOptions): Promise<void>
  /**
   * Searches the saved files of listed projects for `query` (0.95.0). Only ids from `list()`
   * count; any other id rejects `projects/unknown`, and more than `MAX_PROJECT_SEARCH_IDS` ids
   * reject `projects/bad-value`. The files are those `api.vault.search` reads: the project's
   * documents (markdown, and a plugin's own document types), never hidden files or folders (so never `.veneer/`), read from disk, so a
   * document's unsaved edits are not found. Hits come grouped by project in the order of `ids`,
   * at most `MAX_PROJECT_SEARCH_MATCHES` in all (or `options.limit`). A project whose folder is
   * gone adds nothing. Aborting `options.signal` rejects `projects/canceled`. An empty query
   * resolves to none; a query over `MAX_SEARCH_QUERY` characters rejects `vault/out-of-scope`.
   * @example
   * ```ts
   * const hits = await api.projects.search(['p1', 'p2'], 'lighthouse', { limit: 20 })
   * for (const hit of hits) console.log(hit.projectName, hit.path, hit.line)
   * ```
   */
  search(ids: string[], query: string, options?: ProjectSearchOptions): Promise<ProjectSearchHit[]>
  /**
   * Shows a listed project's folder in the system file manager.
   * @example
   * ```ts
   * await api.projects.reveal('p1')
   * ```
   */
  reveal(id: string): Promise<void>
  /**
   * Called when the list changes in any window (an add, a remove, an update, or a folder that went
   * missing). Returns a Disposable; it ends when the plugin unloads.
   * @example
   * ```ts
   * api.projects.onChanged(() => void api.projects.list())
   * ```
   */
  onChanged(handler: () => void): Disposable
  /**
   * Every listed project with its generic counts and the summaries the kernel ran for it, for a
   * dashboard across projects. Results are cached until a project changes; `refresh` runs them
   * again. A summary that failed or ran too long is a `note`, never a rejection.
   * @example
   * ```ts
   * const reports = await api.projects.reports({ refresh: true })
   * ```
   */
  reports(options?: { refresh?: boolean }): Promise<ProjectReport[]>
  /**
   * Attaches the handler for a summary the manifest declares in `contributes.projectSummaries`.
   * The kernel calls it with a read-only reader on one listed project of a matching type, and gives
   * up after `PROJECT_SUMMARY_TIMEOUT_MS`. A throw gives that project a "Couldn't summarize" note.
   * Returns a Disposable; it ends when the plugin unloads.
   * @example
   * ```ts
   * api.projects.registerSummary('my-plugin:summary', async (reader) => {
   *   const files = await reader.list()
   *   return { figures: [{ label: 'Files', value: files.length, unit: 'count' }] }
   * })
   * ```
   */
  registerSummary(
    id: string,
    handler: (reader: ProjectReader, context: ProjectSummaryContext) => Promise<ProjectSummary>
  ): Disposable
}

const FIGURE_UNITS: readonly ProjectFigureUnit[] = [
  'money',
  'hours',
  'words',
  'count',
  'days',
  'rate'
]
const MONTH_KEY = /^\d{4}-(0[1-9]|1[0-2])$/
const DAY_KEY = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/
const MAX_SUMMARY_ITEMS = 500

/**
 * Checks a summary a handler returned and copies it. Returns null when it is not the plain data
 * `ProjectSummary` describes (an unknown unit, a non-finite number, a bad date, a path that leaves
 * the project, or far too many items).
 *
 * @internal
 */
export function cleanProjectSummary(raw: unknown): ProjectSummary | null {
  const isRec = (v: unknown): v is Record<string, unknown> =>
    typeof v === 'object' && v !== null && !Array.isArray(v)
  const text = (v: unknown, max = 200): v is string =>
    typeof v === 'string' && v.trim() !== '' && v.length <= max
  const unit = (v: unknown): v is ProjectFigureUnit => FIGURE_UNITS.includes(v as ProjectFigureUnit)
  if (!isRec(raw) || !Array.isArray(raw.figures) || raw.figures.length > MAX_SUMMARY_ITEMS)
    return null
  const figures: ProjectFigure[] = []
  for (const f of raw.figures) {
    if (!isRec(f) || !text(f.label) || typeof f.value !== 'number' || !Number.isFinite(f.value)) {
      return null
    }
    if (!unit(f.unit)) return null
    figures.push({ label: f.label, value: f.value, unit: f.unit })
  }
  const out: ProjectSummary = { figures }
  if (raw.months !== undefined) {
    if (!Array.isArray(raw.months) || raw.months.length > MAX_SUMMARY_ITEMS) return null
    const months: ProjectMonthSeries[] = []
    for (const m of raw.months) {
      if (!isRec(m) || !text(m.series) || !unit(m.unit) || !isRec(m.values)) return null
      const values: Record<string, number> = {}
      const entries = Object.entries(m.values)
      if (entries.length > 1200) return null
      for (const [key, value] of entries) {
        if (!MONTH_KEY.test(key) || typeof value !== 'number' || !Number.isFinite(value))
          return null
        values[key] = value
      }
      months.push({ series: m.series, values, unit: m.unit })
    }
    out.months = months
  }
  if (raw.due !== undefined) {
    if (!Array.isArray(raw.due) || raw.due.length > MAX_SUMMARY_ITEMS) return null
    const due: ProjectDue[] = []
    for (const d of raw.due) {
      if (!isRec(d) || !text(d.title, 300) || typeof d.due !== 'string' || !DAY_KEY.test(d.due)) {
        return null
      }
      if (!text(d.open, 1000) || d.open.startsWith('/') || d.open.split(/[\\/]/).includes('..')) {
        return null
      }
      if (d.group !== undefined && !text(d.group)) return null
      due.push({
        title: d.title,
        due: d.due,
        open: d.open,
        ...(d.group === undefined ? {} : { group: d.group as string })
      })
    }
    out.due = due
  }
  if (raw.partial !== undefined) {
    if (typeof raw.partial !== 'boolean') return null
    if (raw.partial) out.partial = true
  }
  return out
}

// ---------------------------------------------------------------------------------------------
// The shared text numbers (Epic 121, Story 121.1; API 0.102.0): one place for how many words,
// sentences, and paragraphs a text has and how long it takes to read or say, so Word Count,
// Writing Analysis, the Scripts plugin, and the free tools page never disagree.
// ---------------------------------------------------------------------------------------------

const WORD_CHAR = /[\p{L}\p{N}]/u

/**
 * The words in `text`: a run of non-whitespace that holds a letter or a digit, so a bare `-`,
 * `#`, `>`, or `---` is not one, and markup around a word (`**bold**`, `[link](u)`) does not
 * split it. This is the single word rule; every count in Veneer comes from it. Pass text without
 * front matter (`textStats` skips front matter itself).
 *
 * @example
 * ```ts
 * console.log(countWords('# Title\n\nSome **bold** words.')) // 5
 * ```
 */
export function countWords(text: string): number {
  let count = 0
  for (const token of text.split(/\s+/)) if (token !== '' && WORD_CHAR.test(token)) count++
  return count
}

/** The longest sentence of a text: its length in words and where it sits in the text. */
export interface LongestSentence {
  /** Words in the sentence. */
  words: number
  /** Offset in the text where the sentence starts. */
  from: number
  /** Offset in the text after the sentence's last character. */
  to: number
}

/** The numbers `textStats` reads from a text. */
export interface TextStats {
  /** Words (`countWords`), front matter left out. */
  words: number
  /** Characters of the text after front matter, spaces and line breaks included. */
  characters: number
  /** Characters of the text after front matter, whitespace left out. */
  charactersNoSpaces: number
  /** Sentences in prose, headings, and list items; code blocks are left out. */
  sentences: number
  /** Paragraphs: blocks of prose between blank lines (headings, lists, and code are not). */
  paragraphs: number
  /** Words in a sentence on average, to one decimal place; 0 when there are no sentences. */
  averageSentenceWords: number
  /** The longest sentence, or null when there are no sentences. Offsets are in the given text. */
  longestSentence: LongestSentence | null
}

const ABBREVIATIONS = new Set([
  'dr',
  'mr',
  'mrs',
  'ms',
  'prof',
  'sr',
  'jr',
  'st',
  'mt',
  'vs',
  'inc',
  'ltd',
  'co',
  'fig',
  'e.g',
  'i.e',
  'a.m',
  'p.m',
  'u.s',
  'u.k',
  'approx',
  'dept',
  'est',
  'gen',
  'gov',
  'rev',
  'sen'
])
const LINE_MARKER = /^\s*(?:#{1,6}\s+|[-*+]\s+|\d+[.)]\s+)/
const CLOSERS = '"\'”’)]*_'
const isSpace = (ch: string | undefined): boolean => ch === undefined || /\s/.test(ch)

/** True when the period at `at` ends an abbreviation or an initial, not a sentence. */
function abbreviationAt(src: string, at: number): boolean {
  let start = at
  while (start > 0 && !/\s/.test(src[start - 1] as string)) start--
  const token = src.slice(start, at).replace(/^[("'“‘[]+/, '')
  if (ABBREVIATIONS.has(token.toLowerCase())) return true
  return /^\p{Lu}$/u.test(token) && token !== 'I'
}

/** Where each sentence of `src` starts and ends (offsets in `src`), trailing space trimmed. */
function sentenceSpans(src: string): Array<[number, number]> {
  const spans: Array<[number, number]> = []
  let start = 0
  const close = (end: number): void => {
    let s = start
    while (s < end && /\s/.test(src[s] as string)) s++
    let e = end
    while (e > s && /\s/.test(src[e - 1] as string)) e--
    if (e > s) spans.push([s, e])
  }
  let i = 0
  while (i < src.length) {
    const ch = src[i] as string
    if (ch !== '.' && ch !== '!' && ch !== '?' && ch !== '…') {
      i++
      continue
    }
    let j = i + 1
    while (j < src.length && '.!?…'.includes(src[j] as string)) j++
    const runEnd = j
    while (j < src.length && CLOSERS.includes(src[j] as string)) j++
    if (!isSpace(src[j])) {
      i = runEnd
      continue
    }
    const run = src.slice(i, runEnd)
    let k = j
    while (k < src.length && /\s/.test(src[k] as string)) k++
    const next = src[k]
    const lower = next !== undefined && next !== next.toUpperCase()
    const etc = run === '.' && /\betc$/i.test(src.slice(Math.max(0, i - 4), i))
    const ends =
      !(run === '.' && abbreviationAt(src, i)) &&
      !(run.length > 1 && run.startsWith('.') && lower) &&
      !(run.startsWith('\u2026') && lower) &&
      !(etc && lower) &&
      !(j > runEnd && lower && /^[!?]+$/.test(run))
    if (ends) {
      close(j)
      start = j
    }
    i = j
  }
  close(src.length)
  return spans
}

/**
 * The numbers of a text: words, characters, sentences, paragraphs, the average sentence, and the
 * longest sentence with its place, so a panel can jump to it. YAML front matter is skipped, and
 * code blocks are left out of sentences and paragraphs. Sentences end at `.`, `!`, `?`, or `...`
 * followed by a space (so "Dr. Smith", "e.g. this", initials, and "wait... then" do not split),
 * and a heading or list item is a sentence of its own. The word total is `countWords` on the
 * whole body, so it always agrees with every other count. Pure and fast; it never throws.
 *
 * @example
 * ```ts
 * const stats = textStats('---\ntitle: T\n---\nDr. Smith left. She stayed here too.\n')
 * console.log(stats.words, stats.sentences) // 7 2
 * ```
 */
export function textStats(text: string): TextStats {
  const { frontmatter } = splitFrontmatter(text)
  const base = frontmatter.endsWith('\n') ? frontmatter.length - 1 : frontmatter.length
  const body = text.slice(base)
  let characters = 0
  let charactersNoSpaces = 0
  for (const ch of body) {
    characters++
    if (!/\s/.test(ch)) charactersNoSpaces++
  }
  let sentences = 0
  let sentenceWords = 0
  let paragraphs = 0
  let longest: LongestSentence | null = null

  const addSentences = (from: number, to: number, stripMarker: boolean): boolean => {
    const slice = body.slice(from, to)
    const lead = stripMarker ? (LINE_MARKER.exec(slice)?.[0].length ?? 0) : 0
    const src = slice.slice(lead)
    let any = false
    for (const [s, e] of sentenceSpans(src)) {
      const words = countWords(src.slice(s, e))
      if (words === 0) continue
      any = true
      sentences++
      sentenceWords += words
      if (longest === null || words > longest.words) {
        longest = { words, from: base + from + lead + s, to: base + from + lead + e }
      }
    }
    return any
  }

  let blockStart = -1
  let blockEnd = -1
  const flush = (): void => {
    if (blockStart >= 0 && addSentences(blockStart, blockEnd, false)) paragraphs++
    blockStart = -1
  }
  let fenced = false
  let pos = 0
  while (pos < body.length) {
    let lineEnd = body.indexOf('\n', pos)
    if (lineEnd < 0) lineEnd = body.length
    const line = body.slice(pos, lineEnd)
    const trimmed = line.trim()
    if (/^(```|~~~)/.test(trimmed)) {
      flush()
      fenced = !fenced
    } else if (fenced) {
      // code: no sentences
    } else if (trimmed === '' || /^([-*_])(\s*\1){2,}$/.test(trimmed)) {
      flush()
    } else if (/^\s*(?:#{1,6}\s|[-*+]\s|\d+[.)]\s)/.test(line)) {
      flush()
      addSentences(pos, lineEnd, true)
    } else {
      if (blockStart < 0) blockStart = pos
      blockEnd = lineEnd
    }
    pos = lineEnd + 1
  }
  flush()

  return {
    words: countWords(body),
    characters,
    charactersNoSpaces,
    sentences,
    paragraphs,
    averageSentenceWords: sentences === 0 ? 0 : Math.round((sentenceWords / sentences) * 10) / 10,
    longestSentence: longest
  }
}

/**
 * Seconds to read `words` silently. The default, 238 words a minute, is the average adult
 * silent reading rate of non-fiction in Brysbaert's 2019 meta-analysis of 190 studies. A speed
 * that is not a positive number falls back to the default. Whole seconds.
 *
 * @example
 * ```ts
 * console.log(readingSeconds(2380)) // 600
 * ```
 */
export function readingSeconds(words: number, wpm = 238): number {
  const rate = Number.isFinite(wpm) && wpm > 0 ? wpm : 238
  return Math.round((Math.max(0, words) / rate) * 60)
}

/**
 * Seconds to say `words` aloud. The default, 150 words a minute, is the middle of the 130 to 170
 * a minute that audiobook narration and conference talks settle at. A speed that is not a
 * positive number falls back to the default. Whole seconds.
 *
 * @example
 * ```ts
 * console.log(speakingSeconds(1500)) // 600
 * ```
 */
export function speakingSeconds(words: number, wpm = 150): number {
  const rate = Number.isFinite(wpm) && wpm > 0 ? wpm : 150
  return Math.round((Math.max(0, words) / rate) * 60)
}

/**
 * A time for a writer to read: "Under a minute", "4 min", "1 h 12 min", "2 h". Minutes are
 * rounded; anything under 30 seconds is "Under a minute".
 *
 * @example
 * ```ts
 * console.log(formatDuration(25), formatDuration(240), formatDuration(4320)) // Under a minute 4 min 1 h 12 min
 * ```
 */
export function formatDuration(seconds: number): string {
  const minutes = Math.round(Math.max(0, seconds) / 60)
  if (minutes < 1) return 'Under a minute'
  if (minutes < 60) return `${minutes} min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m === 0 ? `${h} h` : `${h} h ${m} min`
}
