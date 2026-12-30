import { parse as parseYamlText, stringify as stringifyYamlValue, YAMLParseError } from 'yaml';
import { Marked } from 'marked';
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
export const API_VERSION = '0.112.0';
/** Plugin IDs are lowercase-hyphen, e.g. `word-count` (spine: naming). */
export const PLUGIN_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/**
 * Makes the error every part of Veneer rejects with: a `code` such as `my-plugin/no-notes`, a plain message, and optionally the plugin it concerns.
 *
 * @example
 * ```ts
 * throw veneerError('my-plugin/no-notes', 'There are no notes to export.', 'my-plugin')
 * ```
 */
export function veneerError(code, message, pluginId) {
    return pluginId === undefined ? { code, message } : { code, message, pluginId };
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
export function isVeneerError(value) {
    if (typeof value !== 'object' || value === null)
        return false;
    const v = value;
    return (typeof v.code === 'string' &&
        typeof v.message === 'string' &&
        (v.pluginId === undefined || typeof v.pluginId === 'string'));
}
/** `api.vault.search` stops after this many matches across all documents. */
export const MAX_SEARCH_MATCHES = 500;
/** The longest query `api.vault.search` takes; a longer one rejects `vault/out-of-scope`. */
export const MAX_SEARCH_QUERY = 500;
/** The most `keywords` a command or tool may declare, and the longest one (Story 18.4). */
export const MAX_KEYWORDS = 10;
export const MAX_KEYWORD_LENGTH = 40;
/** `api.vault.query` answers with at most this many documents; `limit` is capped here. */
export const MAX_QUERY_RESULTS = 2000;
/** The most keys a query's `frontmatter` may name, and the longest string in a query. */
export const MAX_QUERY_KEYS = 20;
export const MAX_QUERY_TEXT = 500;
/** How much of a hit's line a snippet keeps before the hit, and its longest length. */
const SNIPPET_BEFORE = 30;
const SNIPPET_MAX = 160;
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
export function findInText(text, query, max = MAX_SEARCH_MATCHES) {
    if (query === '' || max <= 0)
        return [];
    const pattern = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'giu');
    const out = [];
    let line = 1;
    let lineStart = 0;
    let scanned = 0;
    for (const hit of text.matchAll(pattern)) {
        const from = hit.index;
        const to = from + hit[0].length;
        // Lines are counted incrementally, so a large file is walked once.
        for (let i = text.indexOf('\n', scanned); i !== -1 && i < from; i = text.indexOf('\n', i + 1)) {
            line++;
            lineStart = i + 1;
        }
        scanned = from;
        let lineEnd = text.indexOf('\n', from);
        if (lineEnd === -1)
            lineEnd = text.length;
        let start = Math.max(lineStart, from - SNIPPET_BEFORE);
        const cut = start > lineStart;
        // Indentation says nothing in a one-line snippet.
        if (!cut)
            while (start < from && /\s/.test(text.charAt(start)))
                start++;
        const end = Math.min(lineEnd, Math.max(to, start + SNIPPET_MAX), start + SNIPPET_MAX * 2);
        const head = cut ? '…' : '';
        const tail = end < lineEnd ? '…' : '';
        const snippet = head + text.slice(start, end) + tail;
        const markFrom = head.length + (from - start);
        const markTo = head.length + (Math.min(to, end) - start);
        out.push({ from, to, line, snippet, marks: [[markFrom, markTo]] });
        if (out.length >= max)
            break;
    }
    return out;
}
/** Frontmatter longer than this many lines is body text, as the editor treats it. */
export const FRONTMATTER_MAX_LINES = 500;
/**
 * Reads the text between `[[` and `]]` into its target, heading, and alias. Pure.
 *
 * @example
 * ```ts
 * const { target, heading, alias } = parseWikiInner('chapters/one#Opening|the start')
 * console.log(target, heading, alias) // 'chapters/one' 'Opening' 'the start'
 * ```
 */
export function parseWikiInner(inner) {
    const bar = inner.indexOf('|');
    const alias = bar === -1 ? null : inner.slice(bar + 1).trim();
    const left = bar === -1 ? inner : inner.slice(0, bar);
    const hash = left.indexOf('#');
    const heading = hash === -1 ? null : left.slice(hash + 1).trim();
    const target = (hash === -1 ? left : left.slice(0, hash)).trim();
    return { target, heading, alias: alias === '' ? null : alias };
}
const WIKI_FILE_EXT = /\.(md|markdown|png|jpe?g|gif|webp|svg|pdf)$/i;
const WIKI_DOC_EXT = /\.(md|markdown)$/i;
const wikiDir = (path) => path.slice(0, Math.max(0, path.lastIndexOf('/')));
const wikiBase = (path) => path.slice(path.lastIndexOf('/') + 1);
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
export function createWikiResolver(paths) {
    const exact = new Map();
    const byName = new Map();
    const put = (key, path) => {
        const list = byName.get(key);
        if (list === undefined)
            byName.set(key, [path]);
        else if (!list.includes(path))
            list.push(path);
    };
    for (const p of paths) {
        exact.set(p.toLowerCase(), p);
        const base = wikiBase(p).toLowerCase();
        put(base, p);
        put(base.replace(WIKI_DOC_EXT, ''), p);
    }
    return (docPath, raw) => {
        const target = raw.trim();
        if (target === '')
            return docPath;
        if (target.includes('/')) {
            const bare = target.replace(/^\/+/, '');
            return exact.get((WIKI_FILE_EXT.test(bare) ? bare : `${bare}.md`).toLowerCase()) ?? null;
        }
        const found = byName.get(target.toLowerCase());
        if (found === undefined || found.length === 0)
            return null;
        const dir = docPath === null ? '' : wikiDir(docPath);
        return ([...found].sort((a, b) => {
            const sameA = wikiDir(a) === dir ? 0 : 1;
            const sameB = wikiDir(b) === dir ? 0 : 1;
            if (sameA !== sameB)
                return sameA - sameB;
            if (a.length !== b.length)
                return a.length - b.length;
            return a < b ? -1 : a > b ? 1 : 0;
        })[0] ?? null);
    };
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
export function wikiTargetFor(path, docPath, resolve, keepExtension = false) {
    const strip = (p) => (keepExtension ? p : p.replace(WIKI_DOC_EXT, ''));
    const name = strip(wikiBase(path));
    return resolve(docPath, name) === path ? name : strip(path);
}
/** Error code `parseYaml` rejects with when the text is not valid YAML (0.68.0). */
export const YAML_ERROR = { invalid: 'yaml/invalid' };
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
export function parseYaml(text) {
    try {
        return parseYamlText(text, { schema: 'core', strict: false, uniqueKeys: false }) ?? null;
    }
    catch (err) {
        const line = err instanceof YAMLParseError ? err.linePos?.[0].line : undefined;
        const reason = err instanceof Error ? (err.message.split('\n')[0] ?? 'invalid') : 'invalid';
        throw veneerError(YAML_ERROR.invalid, line === undefined ? `Not valid YAML: ${reason}` : `Line ${line}: ${reason}`);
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
export function stringifyYaml(value) {
    try {
        return stringifyYamlValue(value);
    }
    catch {
        throw veneerError(YAML_ERROR.invalid, 'That value cannot be written as YAML');
    }
}
const HTML_ESCAPES = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
};
const escapeHtmlText = (text) => text.replace(/[&<>"']/g, (c) => HTML_ESCAPES[c]);
const NAMED_ENTITIES = {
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
};
/** The text with the character references a browser would read in an attribute decoded. */
function decodeHtmlReferences(text) {
    return text.replace(/&(?:#(\d{1,7});?|#[xX]([0-9a-fA-F]{1,6});?|([a-zA-Z][a-zA-Z0-9]*);)/g, (whole, dec, hex, name) => {
        if (dec !== undefined || hex !== undefined) {
            const code = dec !== undefined ? Number(dec) : parseInt(hex, 16);
            return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : '';
        }
        return NAMED_ENTITIES[String(name).toLowerCase()] ?? whole;
    });
}
/**
 * A link or image address that cannot run: no scheme (a path, `#anchor`, `?query`), or http,
 * https, mailto, or tel. The address is read the way a browser reads it: character references
 * decoded (`javascript&colon;`, `&#106;avascript:`), then control characters and spaces dropped
 * (`java<tab>script:`), then the scheme compared in lowercase against the allowlist.
 */
function safeMarkdownUrl(href) {
    /* eslint-disable no-control-regex */
    const flat = decodeHtmlReferences(href).replace(/[\u0000-\u0020\u007f-\u009f\u00a0\u1680\u2000-\u200f\u2028\u2029\u202f\u205f\u3000\ufeff]/g, '');
    /* eslint-enable no-control-regex */
    const head = /^[^/?#]*/.exec(flat)?.[0] ?? '';
    // An unknown character reference before the path could still be a colon; refuse it.
    if (/&[a-zA-Z][a-zA-Z0-9]*;/.test(head))
        return false;
    const colon = head.indexOf(':');
    if (colon === -1)
        return true;
    return ['http', 'https', 'mailto', 'tel'].includes(head.slice(0, colon).toLowerCase());
}
function markdownHtmlRenderer(breaks) {
    return new Marked({
        gfm: true,
        breaks,
        async: false,
        renderer: {
            // HTML a writer typed shows as text; nothing a document says becomes a tag.
            html: ({ text }) => escapeHtmlText(text),
            link(token) {
                return safeMarkdownUrl(token.href) ? false : this.parser.parseInline(token.tokens);
            },
            image(token) {
                return safeMarkdownUrl(token.href) ? false : escapeHtmlText(token.text);
            }
        }
    });
}
const markdownHtmlPlain = markdownHtmlRenderer(false);
const markdownHtmlBreaks = markdownHtmlRenderer(true);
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
export function renderMarkdownHtml(markdown, options = {}) {
    const renderer = options.breaks === true ? markdownHtmlBreaks : markdownHtmlPlain;
    return renderer.parse(markdown);
}
/** Most values `api.workspace.setFieldSuggestions` takes at once. Added in 0.68.0. */
export const MAX_FIELD_SUGGESTIONS = 500;
/** Longest suggested value, in characters. Added in 0.68.0. */
export const MAX_FIELD_SUGGESTION_LENGTH = 80;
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
export function cleanFieldSuggestions(values) {
    if (!Array.isArray(values) || values.some((v) => typeof v !== 'string')) {
        throw veneerError(WORKSPACE_ERROR.badSuggestions, 'Suggestions must be a list of strings');
    }
    const seen = new Set();
    for (const value of values) {
        const trimmed = value.trim();
        if (trimmed === '')
            continue;
        if (trimmed.length > MAX_FIELD_SUGGESTION_LENGTH) {
            throw veneerError(WORKSPACE_ERROR.badSuggestions, `A suggestion can be at most ${MAX_FIELD_SUGGESTION_LENGTH} characters`);
        }
        seen.add(trimmed);
    }
    if (seen.size > MAX_FIELD_SUGGESTIONS) {
        throw veneerError(WORKSPACE_ERROR.badSuggestions, `At most ${MAX_FIELD_SUGGESTIONS} suggestions can be set for a field`);
    }
    return [...seen];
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
export function splitFrontmatter(text) {
    const none = { frontmatter: '', yaml: '', body: text };
    const first = text.indexOf('\n');
    if (first === -1 || text.slice(0, first).trimEnd() !== '---')
        return none;
    let lineStart = first + 1;
    for (let n = 2; n <= FRONTMATTER_MAX_LINES && lineStart <= text.length; n++) {
        const nl = text.indexOf('\n', lineStart);
        const lineEnd = nl === -1 ? text.length : nl;
        const line = text.slice(lineStart, lineEnd).trimEnd();
        if (line === '---' || line === '...') {
            const end = nl === -1 ? text.length : nl + 1;
            return {
                frontmatter: text.slice(0, end),
                yaml: text.slice(first + 1, lineStart),
                body: text.slice(end)
            };
        }
        if (nl === -1)
            break;
        lineStart = nl + 1;
    }
    return none;
}
// ----- The shared compile (Epic 54, API 0.71.0) ---------------------------------------------
/** Error codes `api.compile` rejects with. Added in 0.71.0. */
export const COMPILE_ERROR = {
    /** `join` was given no `folders` and no `files`, or more than `MAX_COMPILE_DOCUMENTS` documents. */
    badOptions: 'compile/bad-options'
};
/** The most documents one `join` reads. Added in 0.71.0. */
export const MAX_COMPILE_DOCUMENTS = 2000;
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
export async function joinDocuments(source, options) {
    const folders = Array.isArray(options.folders) ? options.folders : [];
    const files = Array.isArray(options.files) ? options.files : [];
    if (folders.length === 0 && files.length === 0) {
        throw veneerError(COMPILE_ERROR.badOptions, 'Give join some folders or files');
    }
    const headings = options.headings !== 'none';
    const strip = options.stripFrontmatter !== false;
    const include = typeof options.include === 'function' ? options.include : () => true;
    const rawSep = typeof options.separator === 'string' ? options.separator.trim() : '';
    const between = rawSep === '' ? '\n\n' : `\n\n${rawSep}\n\n`;
    const entries = folders.length > 0 ? await source.list() : [];
    const kinds = new Map(entries.map((e) => [e.path, e.kind]));
    const isDoc = (n) => /\.(md|markdown)$/i.test(n);
    const stem = (path) => path.slice(path.lastIndexOf('/') + 1).replace(/\.(md|markdown)$/i, '');
    const parts = [];
    const sections = [];
    let count = 0;
    const take = async (path) => {
        if (!include(path))
            return null;
        if (++count > MAX_COMPILE_DOCUMENTS) {
            throw veneerError(COMPILE_ERROR.badOptions, `join reads at most ${MAX_COMPILE_DOCUMENTS} documents`);
        }
        const text = await source.read(path);
        const split = splitFrontmatter(text);
        const fm = /^title:[ \t]*(.*)$/m.exec(split.yaml);
        const raw = fm === null ? '' : (fm[1] ?? '').trim().replace(/^(["'])(.*)\1$/, '$2');
        const title = raw === '' ? stem(path) : raw;
        const body = (strip ? split.body : text).trim();
        if (body !== '') {
            parts.push({ path, title, words: split.body.split(/\s+/).filter((w) => w !== '').length });
        }
        return { title, body };
    };
    const alone = async (path) => {
        const doc = await take(path);
        if (doc === null)
            return;
        if (headings)
            sections.push(`# ${doc.title}\n\n${doc.body}`.trimEnd());
        else if (doc.body !== '')
            sections.push(doc.body);
    };
    const walk = async (folder, title) => {
        const names = await source.order(folder);
        const docs = [];
        for (const n of names) {
            const path = `${folder}/${n}`;
            if (kinds.get(path) !== 'file' || !isDoc(n))
                continue;
            const doc = await take(path);
            if (doc !== null && doc.body !== '')
                docs.push(doc.body);
        }
        const body = docs.join(between);
        if (headings)
            sections.push(`# ${title}\n\n${body}`.trimEnd());
        else if (body !== '')
            sections.push(body);
        for (const n of names) {
            if (kinds.get(`${folder}/${n}`) === 'folder')
                await walk(`${folder}/${n}`, n);
        }
    };
    for (const root of folders) {
        const base = root.replace(/\/+$/, '');
        for (const n of await source.order(base)) {
            const path = base === '' ? n : `${base}/${n}`;
            const kind = kinds.get(path);
            if (kind === 'folder')
                await walk(path, n);
            else if (kind === 'file' && isDoc(n))
                await alone(path);
        }
    }
    for (const path of files)
        await alone(path);
    return { markdown: sections.length === 0 ? '' : `${sections.join('\n\n')}\n`, parts };
}
function docxBlocks(markdown) {
    const blocks = [];
    let paragraph = [];
    let code = null;
    const flush = () => {
        if (paragraph.length > 0)
            blocks.push({ kind: 'p', text: paragraph.join(' ') });
        paragraph = [];
    };
    const text = markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
    for (const raw of text.split(/\r?\n/)) {
        if (/^\s*```/.test(raw)) {
            if (code === null) {
                flush();
                code = [];
            }
            else {
                blocks.push({ kind: 'code', text: code.join('\n') });
                code = null;
            }
            continue;
        }
        if (code !== null) {
            code.push(raw);
            continue;
        }
        const heading = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(raw);
        const item = /^\s*(?:[-*+]|\d+[.)])\s+(.*)$/.exec(raw);
        const quote = /^\s*>\s?(.*)$/.exec(raw);
        if (heading !== null) {
            flush();
            blocks.push({ kind: 'h', level: (heading[1] ?? '#').length, text: heading[2] ?? '' });
        }
        else if (item !== null) {
            flush();
            blocks.push({ kind: 'li', text: item[1] ?? '' });
        }
        else if (quote !== null) {
            flush();
            blocks.push({ kind: 'quote', text: quote[1] ?? '' });
        }
        else if (raw.trim() === '') {
            flush();
        }
        else {
            paragraph.push(raw.trim());
        }
    }
    if (code !== null)
        blocks.push({ kind: 'code', text: code.join('\n') });
    flush();
    return blocks;
}
function docxInline(text) {
    const runs = [];
    const pattern = /`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\([^)]*\)/g;
    let last = 0;
    for (const m of text.matchAll(pattern)) {
        const at = m.index ?? 0;
        if (at > last)
            runs.push({ kind: 'text', text: text.slice(last, at) });
        if (m[1] !== undefined)
            runs.push({ kind: 'code', text: m[1] });
        else if (m[2] !== undefined)
            runs.push({ kind: 'bold', text: m[2] });
        else if (m[3] !== undefined)
            runs.push({ kind: 'italic', text: m[3] });
        else
            runs.push({ kind: 'text', text: m[4] ?? '' });
        last = at + m[0].length;
    }
    if (last < text.length)
        runs.push({ kind: 'text', text: text.slice(last) });
    return runs;
}
/** Private-use marks that carry tracked changes through the markdown blocks of `markdownToDocx`. */
const TRACK_INS = '\uE000';
const TRACK_DEL = '\uE001';
const TRACK_END = '\uE002';
const TRACK_MARKS = /[\uE000-\uE002]/g;
const TRACK_DELETED = /\uE001[^\uE002]*\uE002/g;
const TRACK_INSERTED = /\uE000[^\uE002]*\uE002/g;
function stripFrontmatterBlock(text) {
    return text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
}
/** What `wordDiff` marks as one side of a line: block syntax stays outside the mark. */
const TRACK_LINE_PREFIX = /^(?:\s*(?:#{1,6}[ \t]+|[-*+][ \t]+|\d+[.)][ \t]+|>[ \t]?))*/;
/** `after` as markdown with its inserted and deleted words wrapped in the track marks. */
function trackedMarkdown(before, after) {
    let out = '';
    const put = (text, mark) => {
        const lines = text.split('\n');
        lines.forEach((line, i) => {
            if (i > 0)
                out += '\n';
            if (line === '')
                return;
            const atStart = out === '' || out.endsWith('\n');
            const prefix = atStart ? (TRACK_LINE_PREFIX.exec(line)?.[0] ?? '') : '';
            const rest = line.slice(prefix.length);
            out += prefix + (rest === '' ? '' : mark + rest + TRACK_END);
        });
    };
    for (const seg of wordDiff(before.replace(/\r\n/g, '\n'), after.replace(/\r\n/g, '\n'))) {
        if (seg.kind === 'equal')
            out += seg.text;
        else
            put(seg.text, seg.kind === 'insert' ? TRACK_INS : TRACK_DEL);
    }
    return out;
}
const xmlEscape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const CRC_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n += 1) {
        let c = n;
        for (let k = 0; k < 8; k += 1)
            c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        table[n] = c >>> 0;
    }
    return table;
})();
function crc32(bytes) {
    let c = 0xffffffff;
    for (const byte of bytes)
        c = (CRC_TABLE[(c ^ byte) & 0xff] ?? 0) ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
}
/** A zip with every entry stored (no compression): enough for a .docx. */
function storedZip(entries) {
    const encoder = new TextEncoder();
    const parts = [];
    const central = [];
    let offset = 0;
    const u16 = (v) => [v & 0xff, (v >>> 8) & 0xff];
    const u32 = (v) => [
        v & 0xff,
        (v >>> 8) & 0xff,
        (v >>> 16) & 0xff,
        (v >>> 24) & 0xff
    ];
    for (const [name, text] of entries) {
        const nameBytes = encoder.encode(name);
        const data = encoder.encode(text);
        const crc = crc32(data);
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
        ];
        parts.push(Uint8Array.from(header), nameBytes, data);
        central.push(Uint8Array.from([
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
        ]), nameBytes);
        offset += header.length + nameBytes.length + data.length;
    }
    const centralSize = central.reduce((n, p) => n + p.length, 0);
    const end = Uint8Array.from([
        ...u32(0x06054b50),
        ...u16(0),
        ...u16(0),
        ...u16(entries.length),
        ...u16(entries.length),
        ...u32(centralSize),
        ...u32(offset),
        ...u16(0)
    ]);
    const all = [...parts, ...central, end];
    const out = new Uint8Array(all.reduce((n, p) => n + p.length, 0));
    let at = 0;
    for (const p of all) {
        out.set(p, at);
        at += p.length;
    }
    return out;
}
const DOCX_STYLES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:pPr><w:spacing w:after="160" w:line="276" w:lineRule="auto"/></w:pPr><w:rPr><w:sz w:val="24"/></w:rPr></w:style>${[
    1, 2, 3, 4, 5, 6
]
    .map((n) => `<w:style w:type="paragraph" w:styleId="Heading${n}"><w:name w:val="heading ${n}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="80"/><w:outlineLvl w:val="${n - 1}"/></w:pPr><w:rPr><w:b/><w:sz w:val="${Math.max(24, 40 - n * 4)}"/></w:rPr></w:style>`)
    .join('')}</w:styles>`;
const SCENE_BREAK_MARK = '⁣scene-break⁣';
const MONO = '<w:rPr><w:rFonts w:ascii="Courier New" w:hAnsi="Courier New"/></w:rPr>';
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
export function markdownToDocx(markdown, options = {}) {
    const separator = typeof options.separator === 'string' ? options.separator : '';
    const sep = separator.trim();
    const tracked = options.tracked;
    const trackAuthor = tracked !== undefined && typeof tracked.author === 'string' && tracked.author.trim() !== ''
        ? tracked.author.trim()
        : 'Veneer';
    const trackDate = (tracked !== undefined && typeof tracked.date === 'string' && tracked.date !== ''
        ? tracked.date
        : new Date().toISOString()).replace(/\.\d+Z$/, 'Z');
    let trackId = 0;
    const trackAttrs = () => `w:id="${++trackId}" w:author="${xmlEscape(trackAuthor)}" w:date="${xmlEscape(trackDate)}"`;
    if (tracked !== undefined) {
        markdown = trackedMarkdown(stripFrontmatterBlock(typeof tracked.base === 'string' ? tracked.base : ''), stripFrontmatterBlock(markdown));
    }
    const stripTrack = (text) => text.replace(TRACK_MARKS, '');
    const marked = sep === ''
        ? markdown
        : markdown
            .split('\n')
            .map((l) => (l.trim() === sep ? SCENE_BREAK_MARK : l))
            .join('\n');
    const runText = (props, text, mode) => {
        if (mode === 2) {
            return `<w:del ${trackAttrs()}><w:r>${props}<w:delText xml:space="preserve">${xmlEscape(text)}</w:delText></w:r></w:del>`;
        }
        const run = `<w:r>${props}<w:t xml:space="preserve">${xmlEscape(text)}</w:t></w:r>`;
        return mode === 1 ? `<w:ins ${trackAttrs()}>${run}</w:ins>` : run;
    };
    const runs = (text) => {
        let mode = 0;
        return docxInline(text)
            .map((run) => {
            const props = run.kind === 'bold'
                ? '<w:rPr><w:b/></w:rPr>'
                : run.kind === 'italic'
                    ? '<w:rPr><w:i/></w:rPr>'
                    : run.kind === 'code'
                        ? MONO
                        : '';
            let out = '';
            let buf = '';
            const flush = () => {
                if (buf !== '')
                    out += runText(props, buf, mode);
                buf = '';
            };
            for (const ch of run.text) {
                if (ch === TRACK_INS || ch === TRACK_DEL || ch === TRACK_END) {
                    flush();
                    mode = ch === TRACK_INS ? 1 : ch === TRACK_DEL ? 2 : 0;
                }
                else
                    buf += ch;
            }
            flush();
            return out;
        })
            .join('');
    };
    /** The paragraph mark of a paragraph that is all inserted or all deleted is tracked too. */
    const paraMark = (text) => {
        if (tracked === undefined)
            return '';
        const rest = text.replace(TRACK_DELETED, '').replace(TRACK_INSERTED, '');
        if (stripTrack(rest).trim() !== '')
            return '';
        if (text.includes(TRACK_DEL))
            return `<w:rPr><w:del ${trackAttrs()}/></w:rPr>`;
        if (text.includes(TRACK_INS))
            return `<w:rPr><w:ins ${trackAttrs()}/></w:rPr>`;
        return '';
    };
    const pPr = (inner, text) => {
        const all = inner + paraMark(text);
        return all === '' ? '' : `<w:pPr>${all}</w:pPr>`;
    };
    const paragraphs = docxBlocks(marked).map((b) => {
        if (b.kind === 'p' && stripTrack(b.text) === SCENE_BREAK_MARK) {
            return `<w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:t xml:space="preserve">${xmlEscape(sep)}</w:t></w:r></w:p>`;
        }
        if (b.kind === 'h') {
            return `<w:p>${pPr(`<w:pStyle w:val="Heading${b.level}"/>`, b.text)}${runs(b.text)}</w:p>`;
        }
        if (b.kind === 'li') {
            return `<w:p>${pPr('<w:ind w:left="720" w:hanging="360"/>', b.text)}<w:r><w:t xml:space="preserve">• </w:t></w:r>${runs(b.text)}</w:p>`;
        }
        if (b.kind === 'quote') {
            return `<w:p>${pPr('<w:ind w:left="720"/>', b.text)}${runs(b.text)}</w:p>`;
        }
        if (b.kind === 'code') {
            return `<w:p><w:r>${MONO}<w:t xml:space="preserve">${xmlEscape(stripTrack(b.text))}</w:t></w:r></w:p>`;
        }
        return `<w:p>${pPr('', b.text)}${runs(b.text)}</w:p>`;
    });
    const ns = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
    const title = typeof options.title === 'string' ? options.title.trim() : '';
    const core = title === ''
        ? []
        : [
            [
                'docProps/core.xml',
                `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${xmlEscape(title)}</dc:title></cp:coreProperties>`
            ]
        ];
    const types = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>${title === '' ? '' : '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>'}</Types>`;
    const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>${title === '' ? '' : '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>'}</Relationships>`;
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
    ]);
}
/** A diff that would need more edits than this between two anchors gives up on that stretch. */
const DIFF_MAX_EDITS = 2000;
/** A changed stretch longer than this many words and spaces is shown whole, not word by word. */
const DIFF_MAX_REGION_TOKENS = 60000;
/** Recursion limit for anchoring on unique lines or words; past it, the plain diff takes over. */
const DIFF_MAX_DEPTH = 48;
const RUN_EQUAL = 0;
const RUN_DELETE = 1;
const RUN_INSERT = 2;
/** Runs are flat pairs (kind, count); a run the same kind as the last one extends it. */
function pushRun(out, kind, count) {
    if (count === 0)
        return;
    if (out.length > 0 && out[out.length - 2] === kind)
        out[out.length - 1] += count;
    else
        out.push(kind, count);
}
/**
 * Myers' O(ND) diff, giving up past `maxEdits`. Each step keeps only the diagonals it reached,
 * so memory is O(D²), not O(D·(N+M)).
 */
function myersRuns(a, b, maxEdits, out) {
    const n = a.length;
    const m = b.length;
    const limit = Math.min(maxEdits, n + m);
    const off = limit + 1;
    const v = new Int32Array(2 * limit + 3);
    const trace = [];
    for (let d = 0; d <= limit; d++) {
        // Diagonals -d-1 .. d+1 as they stood before this step, at index k + d + 1.
        trace.push(v.slice(off - d - 1, off + d + 2));
        for (let k = -d; k <= d; k += 2) {
            let x = k === -d || (k !== d && v[off + k - 1] < v[off + k + 1])
                ? v[off + k + 1]
                : v[off + k - 1] + 1;
            let y = x - k;
            while (x < n && y < m && a[x] === b[y]) {
                x++;
                y++;
            }
            v[off + k] = x;
            if (x >= n && y >= m) {
                const ops = [];
                let cx = n;
                let cy = m;
                for (let s = d; s > 0; s--) {
                    const t = trace[s];
                    const ck = cx - cy;
                    const at = (kk) => t[kk + s + 1];
                    const prevK = ck === -s || (ck !== s && at(ck - 1) < at(ck + 1)) ? ck + 1 : ck - 1;
                    const prevX = at(prevK);
                    const prevY = prevX - prevK;
                    while (cx > prevX && cy > prevY) {
                        ops.push(RUN_EQUAL);
                        cx--;
                        cy--;
                    }
                    ops.push(cx === prevX ? RUN_INSERT : RUN_DELETE);
                    cx = prevX;
                    cy = prevY;
                }
                for (let i = 0; i < cx; i++)
                    ops.push(RUN_EQUAL);
                for (let i = ops.length - 1; i >= 0; i--)
                    pushRun(out, ops[i], 1);
                return true;
            }
        }
    }
    return false;
}
/**
 * Pairs of positions whose item occurs exactly once in each side, longest in-order subset
 * (patience diff's anchors). Prose rarely repeats a whole line, so this splits a long document
 * into small gaps cheaply.
 */
function uniqueAnchors(a, b) {
    const count = new Map();
    for (let i = 0; i < a.length; i++)
        count.set(a[i], (count.get(a[i]) ?? 0) + 1);
    const inB = new Map();
    for (let j = 0; j < b.length; j++) {
        const c = count.get(b[j]);
        if (c !== 1)
            continue;
        inB.set(b[j], inB.has(b[j]) ? -1 : j);
    }
    const pairs = [];
    for (let i = 0; i < a.length; i++) {
        const j = inB.get(a[i]);
        if (j !== undefined && j >= 0)
            pairs.push([i, j]);
    }
    if (pairs.length === 0)
        return pairs;
    // Longest increasing run of b positions (patience sorting), so anchors never cross.
    const tails = [];
    const prev = new Int32Array(pairs.length).fill(-1);
    for (let p = 0; p < pairs.length; p++) {
        let lo = 0;
        let hi = tails.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (pairs[tails[mid]][1] < pairs[p][1])
                lo = mid + 1;
            else
                hi = mid;
        }
        if (lo > 0)
            prev[p] = tails[lo - 1];
        tails[lo] = p;
    }
    const out = [];
    for (let p = tails[tails.length - 1]; p !== -1; p = prev[p])
        out.push(pairs[p]);
    return out.reverse();
}
function diffRuns(a, b, out, depth) {
    const min = Math.min(a.length, b.length);
    let start = 0;
    while (start < min && a[start] === b[start])
        start++;
    let endA = a.length;
    let endB = b.length;
    while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
        endA--;
        endB--;
    }
    pushRun(out, RUN_EQUAL, start);
    const ma = a.subarray(start, endA);
    const mb = b.subarray(start, endB);
    if (ma.length === 0 || mb.length === 0) {
        pushRun(out, RUN_DELETE, ma.length);
        pushRun(out, RUN_INSERT, mb.length);
    }
    else {
        const anchors = depth < DIFF_MAX_DEPTH ? uniqueAnchors(ma, mb) : [];
        if (anchors.length > 0) {
            let pa = 0;
            let pb = 0;
            for (const [ia, ib] of anchors) {
                diffRuns(ma.subarray(pa, ia), mb.subarray(pb, ib), out, depth + 1);
                pushRun(out, RUN_EQUAL, 1);
                pa = ia + 1;
                pb = ib + 1;
            }
            diffRuns(ma.subarray(pa), mb.subarray(pb), out, depth + 1);
        }
        else if (!myersRuns(ma, mb, DIFF_MAX_EDITS, out)) {
            pushRun(out, RUN_DELETE, ma.length);
            pushRun(out, RUN_INSERT, mb.length);
        }
    }
    pushRun(out, RUN_EQUAL, a.length - endA);
}
/** Diffs two lists of strings; `ids` gives equal strings one number across both. */
function diffPieces(a, b, emit) {
    const ids = new Map();
    const intern = (list) => {
        const out = new Int32Array(list.length);
        for (let i = 0; i < list.length; i++) {
            let id = ids.get(list[i]);
            if (id === undefined)
                ids.set(list[i], (id = ids.size));
            out[i] = id;
        }
        return out;
    };
    const runs = [];
    diffRuns(intern(a), intern(b), runs, 0);
    let ia = 0;
    let ib = 0;
    for (let r = 0; r < runs.length; r += 2) {
        const count = runs[r + 1];
        if (runs[r] === RUN_EQUAL) {
            emit('equal', a.slice(ia, ia + count).join(''));
            ia += count;
            ib += count;
        }
        else if (runs[r] === RUN_DELETE) {
            emit('delete', a.slice(ia, ia + count).join(''));
            ia += count;
        }
        else {
            emit('insert', b.slice(ib, ib + count).join(''));
            ib += count;
        }
    }
}
const splitLines = (text) => text.match(/[^\n]*\n|[^\n]+$/g) ?? [];
const splitWords = (text) => text.match(/\s+|\S+/g) ?? [];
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
export function wordDiff(before, after) {
    const raw = [];
    const emit = (kind, text) => {
        if (text !== '')
            raw.push({ kind, text });
    };
    let oldRegion = [];
    let newRegion = [];
    const flush = () => {
        if (oldRegion.length === 0 && newRegion.length === 0)
            return;
        const oldText = oldRegion.join('');
        const newText = newRegion.join('');
        const oldWords = splitWords(oldText);
        const newWords = splitWords(newText);
        if (oldWords.length + newWords.length > DIFF_MAX_REGION_TOKENS) {
            emit('delete', oldText);
            emit('insert', newText);
        }
        else {
            diffPieces(oldWords, newWords, emit);
        }
        oldRegion = [];
        newRegion = [];
    };
    diffPieces(splitLines(before), splitLines(after), (kind, text) => {
        if (kind === 'equal') {
            flush();
            emit('equal', text);
        }
        else if (kind === 'delete')
            oldRegion.push(text);
        else
            newRegion.push(text);
    });
    flush();
    return tidyWordDiff(raw);
}
/**
 * Spaces (not line breaks) between two changes join them; each run of changes becomes one
 * deletion then one insertion; neighbours of one kind merge.
 */
function tidyWordDiff(raw) {
    const out = [];
    let del = '';
    let ins = '';
    const flushChange = () => {
        if (del !== '')
            out.push({ kind: 'delete', text: del });
        if (ins !== '')
            out.push({ kind: 'insert', text: ins });
        del = '';
        ins = '';
    };
    for (let i = 0; i < raw.length; i++) {
        const s = raw[i];
        if (s.kind === 'delete')
            del += s.text;
        else if (s.kind === 'insert')
            ins += s.text;
        else if ((del !== '' || ins !== '') &&
            i + 1 < raw.length &&
            raw[i + 1].kind !== 'equal' &&
            /^[^\S\n]+$/.test(s.text)) {
            del += s.text;
            ins += s.text;
        }
        else {
            flushChange();
            const last = out[out.length - 1];
            if (last !== undefined && last.kind === 'equal')
                last.text += s.text;
            else
                out.push({ kind: 'equal', text: s.text });
        }
    }
    flushChange();
    return out;
}
const DATE_TOKEN = /\[([^\]]*)\]|YYYY|YY|MMMM|MMM|MM|M|DD|D|dddd|ddd|HH|mm/g;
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
];
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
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
export function formatDatePattern(format, date) {
    const pad = (n, width = 2) => String(n).padStart(width, '0');
    return format.replace(DATE_TOKEN, (token, literal) => {
        if (literal !== undefined)
            return literal;
        switch (token) {
            case 'YYYY':
                return pad(date.getFullYear(), 4);
            case 'YY':
                return pad(date.getFullYear() % 100);
            case 'MMMM':
                return MONTH_NAMES[date.getMonth()];
            case 'MMM':
                return MONTH_NAMES[date.getMonth()].slice(0, 3);
            case 'MM':
                return pad(date.getMonth() + 1);
            case 'M':
                return String(date.getMonth() + 1);
            case 'DD':
                return pad(date.getDate());
            case 'D':
                return String(date.getDate());
            case 'dddd':
                return DAY_NAMES[date.getDay()];
            case 'ddd':
                return DAY_NAMES[date.getDay()].slice(0, 3);
            case 'HH':
                return pad(date.getHours());
            default:
                return pad(date.getMinutes());
        }
    });
}
/** The first letters in `format` that are not a date token, or null when every one is. */
function unsupportedDateToken(format) {
    const rest = format.replace(DATE_TOKEN, '\u0000');
    const found = /([A-Za-z])\1*/.exec(rest);
    return found === null ? null : found[0];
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
export function datePatternProblem(pattern) {
    if (pattern.includes('{{title}}'))
        return 'A date pattern cannot use {{title}}.';
    for (const part of pattern.matchAll(/\{\{date:([^}]*)\}\}/g)) {
        const bad = unsupportedDateToken(part[1]);
        if (bad !== null)
            return `The date token "${bad}" is not supported.`;
    }
    return null;
}
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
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
export function parseDatePattern(pattern, path) {
    if (datePatternProblem(pattern) !== null)
        return null;
    const kinds = [];
    const source = pattern
        .split(/(\{\{date:[^}]*\}\})/)
        .map((part) => {
        const date = /^\{\{date:([^}]*)\}\}$/.exec(part);
        if (date === null)
            return escapeRegExp(part);
        let out = '';
        let last = 0;
        for (const m of date[1].matchAll(DATE_TOKEN)) {
            out += escapeRegExp(date[1].slice(last, m.index));
            last = m.index + m[0].length;
            if (m[1] !== undefined) {
                out += escapeRegExp(m[1]);
                continue;
            }
            kinds.push(m[0]);
            switch (m[0]) {
                case 'YYYY':
                    out += '(\\d{4})';
                    break;
                case 'YY':
                case 'MM':
                case 'DD':
                case 'HH':
                case 'mm':
                    out += '(\\d{2})';
                    break;
                case 'M':
                case 'D':
                    out += '(\\d{1,2})';
                    break;
                case 'MMMM':
                    out += `(${MONTH_NAMES.join('|')})`;
                    break;
                case 'MMM':
                    out += `(${MONTH_NAMES.map((n) => n.slice(0, 3)).join('|')})`;
                    break;
                case 'dddd':
                    out += `(${DAY_NAMES.join('|')})`;
                    break;
                default:
                    out += `(${DAY_NAMES.map((n) => n.slice(0, 3)).join('|')})`;
            }
        }
        return out + escapeRegExp(date[1].slice(last));
    })
        .join('');
    const match = new RegExp(`^${source}$`, 'i').exec(path);
    if (match === null)
        return null;
    let year = null;
    let month = null;
    let day = null;
    let weekday = null;
    let agree = true;
    const set = (current, next) => {
        if (current !== null && current !== next)
            agree = false;
        return next;
    };
    kinds.forEach((kind, i) => {
        const text = match[i + 1];
        switch (kind) {
            case 'YYYY':
                year = set(year, Number(text));
                break;
            case 'YY':
                year = set(year, 2000 + Number(text));
                break;
            case 'MM':
            case 'M':
                month = set(month, Number(text));
                break;
            case 'MMMM':
                month = set(month, MONTH_NAMES.findIndex((n) => n.toLowerCase() === text.toLowerCase()) + 1);
                break;
            case 'MMM':
                month = set(month, MONTH_NAMES.findIndex((n) => n.slice(0, 3).toLowerCase() === text.toLowerCase()) + 1);
                break;
            case 'DD':
            case 'D':
                day = set(day, Number(text));
                break;
            case 'dddd':
            case 'ddd':
                weekday = text.slice(0, 3).toLowerCase();
                break;
            default:
                break;
        }
    });
    if (!agree || year === null || month === null || day === null)
        return null;
    const check = new Date(year, month - 1, day);
    if (check.getFullYear() !== year || check.getMonth() !== month - 1 || check.getDate() !== day) {
        return null;
    }
    if (weekday !== null && DAY_NAMES[check.getDay()].slice(0, 3).toLowerCase() !== weekday) {
        return null;
    }
    return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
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
];
/** How long a renderer may take before the plain block stays and the failure is reported. */
export const BLOCK_RENDER_TIMEOUT_MS = 2000;
/** The values `SyntaxContribution.look` and `SyntaxView.look` may take. */
export const SYNTAX_LOOKS = ['plain', 'chip', 'faint', 'superscript', 'above'];
/** How long a syntax handler may take. */
export const SYNTAX_RENDER_TIMEOUT_MS = 2000;
/** The values `ViewItem.role` takes; the kernel ignores any other. */
export const VIEW_ITEM_ROLES = ['heading', 'text', 'note'];
/** The most tags a card shows. */
export const MAX_CARD_TAGS = 3;
/** The deepest `ViewItem.depth` a list row can take (six heading levels: 0 to 5). */
export const MAX_LIST_DEPTH = 5;
/** The most items one `checklist` field draws; more are cut, with a line saying so. */
export const MAX_CHECKLIST_ITEMS = 5000;
/** The most blocks a `prompter` view takes. Added in 0.86.0. */
export const MAX_PROMPTER_BLOCKS = 2000;
/** The most characters a `prompter` view takes in all its blocks. Added in 0.86.0. */
export const MAX_PROMPTER_CHARS = 300_000;
/** The speeds, in words a minute, a `prompter` view takes. Added in 0.86.0. */
export const PROMPTER_WPM = { min: 60, max: 300 };
/** The kinds of value a project type's frontmatter field can hold. */
export const FRONTMATTER_FIELD_TYPES = [
    'text',
    'number',
    'boolean',
    'date',
    'list',
    'choice'
];
const FRONTMATTER_TYPE_NAMES = {
    text: 'text',
    number: 'a number',
    boolean: 'true or false',
    date: 'a date like 2026-10-16',
    list: 'a list',
    choice: 'one of the choices'
};
function fitsFieldType(type, value, hasList, options) {
    const v = value.trim().replace(/^(['"])(.*)\1$/, '$2');
    switch (type) {
        case 'text':
            return v !== '';
        case 'number':
            return /^-?\d+(?:\.\d+)?$/.test(v);
        case 'boolean':
            return /^(?:true|false)$/i.test(v);
        case 'date':
            return /^\d{4}-\d{2}-\d{2}(?:[T ].*)?$/.test(v);
        case 'list':
            return hasList || /^\[.*\]$/.test(v);
        case 'choice':
            return options === undefined || options.includes(v);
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
export function adviseFrontmatter(frontmatter, fields) {
    const present = new Map();
    let last = null;
    for (const line of (frontmatter ?? '').replace(/\r\n?/g, '\n').split('\n')) {
        const entry = /^([A-Za-z0-9_-]+)\s*:\s*(.*)$/.exec(line);
        if (entry !== null) {
            last = entry[1];
            present.set(last, { value: entry[2], list: false });
        }
        else if (last !== null && /^\s*-\s+\S/.test(line)) {
            present.set(last, { value: present.get(last)?.value ?? '', list: true });
        }
    }
    const out = [];
    for (const field of fields) {
        const label = field.label ?? field.key;
        const found = present.get(field.key);
        if (found === undefined || (found.value.trim() === '' && !found.list)) {
            if (field.required === true) {
                out.push({ key: field.key, problem: 'missing', message: `${label} is missing.` });
            }
            continue;
        }
        if (!fitsFieldType(field.type, found.value, found.list, field.options)) {
            out.push({
                key: field.key,
                problem: 'wrong-type',
                message: field.type === 'choice' && field.options !== undefined
                    ? `${label} is not one of ${field.options.join(', ')}.`
                    : `${label} should be ${FRONTMATTER_TYPE_NAMES[field.type]}.`
            });
        }
    }
    return out;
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
];
/** What a selection is, for a tool's `appliesTo` (FR-23). `any` applies to every kind. */
export const TOOL_APPLIES_TO = ['word', 'phrase', 'sentence', 'paragraph', 'any'];
/** What a tool asks the kernel to assemble for it (FR-23, AD-10). */
export const TOOL_CONTEXTS = [
    'selection',
    'paragraph',
    'section',
    'title',
    'frontmatter',
    'document'
];
/**
 * Whether `value` is a well-formed `ToolResult`.
 * @internal
 */
export function isToolResult(value) {
    if (typeof value !== 'object' || value === null)
        return false;
    const r = value;
    if (r.kind === 'replace') {
        const strings = (v) => Array.isArray(v) && v.length > 0 && v.every((o) => typeof o === 'string');
        if (!strings(r.options))
            return false;
        if (r.groups !== undefined) {
            const groups = r.groups;
            if (!Array.isArray(groups))
                return false;
            for (const g of groups) {
                if (typeof g !== 'object' || g === null)
                    return false;
                const group = g;
                if (typeof group.label !== 'string' || !strings(group.options))
                    return false;
            }
        }
        if (r.more !== undefined) {
            const more = r.more;
            if (typeof more !== 'object' || more === null || typeof more.label !== 'string')
                return false;
        }
        return true;
    }
    if (r.kind === 'insert')
        return typeof r.text === 'string';
    if (r.kind === 'open')
        return typeof r.url === 'string' && r.url.length <= 8192;
    if (r.kind === 'info') {
        return (Array.isArray(r.items) &&
            r.items.every((i) => {
                if (typeof i !== 'object' || i === null)
                    return false;
                const item = i;
                return (typeof item.text === 'string' &&
                    (item.insertable === undefined || typeof item.insertable === 'boolean'));
            }));
    }
    return false;
}
/**
 * Whether a tool applies to a selection of `kind`, or to none (`null`) (FR-23).
 * @internal
 */
export function toolApplies(tool, kind) {
    if (kind === null)
        return tool.worksWithoutSelection;
    return tool.appliesTo.includes('any') || tool.appliesTo.includes(kind);
}
/**
 * The one change that turns `before` into `after`: everything between their common prefix and
 * common suffix. The kernel uses it to apply `vault.process` on the open document as one edit,
 * and main uses the same span to splice a save into the file's bytes (AD-8).
 *
 * @internal
 */
export function changedSpan(before, after) {
    const max = Math.min(before.length, after.length);
    let prefix = 0;
    while (prefix < max && before.charCodeAt(prefix) === after.charCodeAt(prefix))
        prefix++;
    let suffix = 0;
    while (suffix < max - prefix &&
        before.charCodeAt(before.length - 1 - suffix) === after.charCodeAt(after.length - 1 - suffix)) {
        suffix++;
    }
    return {
        from: prefix,
        to: before.length - suffix,
        text: after.slice(prefix, after.length - suffix)
    };
}
/**
 * Checks a change set against a document of `length` characters: every change in range, the
 * list sorted by position, and no two overlapping. Throws `editor/bad-change` otherwise.
 * Editor hosts run it in `applyResult`; the fake host runs it in `editor.edit`.
 *
 * @internal
 */
export function checkTextChanges(changes, length) {
    let end = 0;
    for (const change of changes) {
        const ok = typeof change === 'object' &&
            change !== null &&
            Number.isInteger(change.from) &&
            Number.isInteger(change.to) &&
            typeof change.text === 'string' &&
            change.from >= end &&
            change.to >= change.from &&
            change.to <= length;
        if (!ok) {
            throw veneerError(EDITOR_ERROR.badChange, 'Each change must be in range, sorted, and not overlap another');
        }
        end = change.to;
    }
}
/** At most this many marks per plugin, across all its sets (Story 9.17). */
export const MAX_MARKS = 3000;
/** The most characters of a mark's `removed` text the page draws; the tooltip keeps all of it (0.109.0). */
export const MAX_REMOVED_LENGTH = 2000;
const MARK_KINDS = ['note', 'flag', 'change'];
/**
 * Checks the marks handed to `api.editor.setMarks` and copies them. `others` is how many marks
 * the plugin's other sets already hold. Returns the marks, or a plain sentence saying why not.
 *
 * @internal
 */
export function checkMarks(raw, others = 0) {
    const bad = (message) => ({ ok: false, message });
    if (!Array.isArray(raw))
        return bad('Marks must be a list.');
    if (raw.length + others > MAX_MARKS) {
        return bad(`A plugin may set at most ${MAX_MARKS} marks.`);
    }
    const ids = new Set();
    const marks = [];
    for (const item of raw) {
        const m = (typeof item === 'object' && item !== null ? item : {});
        if (typeof m.id !== 'string' || m.id === '' || ids.has(m.id)) {
            return bad('Every mark needs an id that no other mark in its set uses.');
        }
        if (m.id.length > MAX_VIEW_TEXT)
            return bad(`A mark’s id is at most ${MAX_VIEW_TEXT} characters.`);
        ids.add(m.id);
        if (m.removed !== undefined && (typeof m.removed !== 'string' || m.removed === '')) {
            return bad('A mark’s removed text must be non-empty text.');
        }
        const point = typeof m.removed === 'string';
        if (typeof m.from !== 'number' ||
            typeof m.to !== 'number' ||
            !Number.isInteger(m.from) ||
            !Number.isInteger(m.to) ||
            m.from < 0 ||
            (point ? m.to !== m.from : m.to <= m.from)) {
            return bad(point
                ? 'A mark with removed text sits at one spot: `to` equals `from`.'
                : 'A mark needs a range: whole numbers with `to` after `from`.');
        }
        if (typeof m.kind !== 'string' || !MARK_KINDS.includes(m.kind)) {
            return bad('A mark’s kind is note, flag, or change.');
        }
        if (m.label !== undefined && typeof m.label !== 'string') {
            return bad('A mark’s label must be text.');
        }
        if (typeof m.label === 'string' && m.label.length > MAX_VIEW_TEXT) {
            return bad(`A mark’s label is at most ${MAX_VIEW_TEXT} characters.`);
        }
        if (m.strong !== undefined && typeof m.strong !== 'boolean') {
            return bad('A mark’s strong is true or false.');
        }
        const mark = { id: m.id, from: m.from, to: m.to, kind: m.kind };
        if (typeof m.label === 'string' && m.label !== '')
            mark.label = m.label;
        if (typeof m.removed === 'string')
            mark.removed = m.removed;
        if (m.strong === true)
            mark.strong = true;
        marks.push(mark);
    }
    return { ok: true, marks };
}
/** At most this many text styles per plugin, across all its sets (Story 53.3). */
export const MAX_TEXT_STYLES = 20000;
/** The longest text `api.editor.setStatus` shows, in characters (Story 53.5). */
export const MAX_STATUS_LENGTH = 80;
/**
 * Cleans the text handed to `api.editor.setStatus`: one line, at most `MAX_STATUS_LENGTH` characters.
 * @example
 * ```ts
 * console.log(cleanStatus('Page 3\nof 90')) // 'Page 3 of 90'
 * console.log(cleanStatus(null) === '') // true
 * ```
 */
export function cleanStatus(text) {
    if (typeof text !== 'string')
        return '';
    const oneLine = Array.from(text.replace(/\s+/g, ' '))
        .filter((c) => c >= ' ' && c !== '\u007f')
        .join('');
    return oneLine.trim().slice(0, MAX_STATUS_LENGTH);
}
/** The theme colors a `TextStyle.tone` names (API 0.87.0). */
export const TEXT_TONES = [
    'accent',
    'keyword',
    'variable',
    'function',
    'string',
    'comment'
];
/**
 * Checks the styles handed to `api.editor.setTextStyles` and copies them. `others` is how many
 * styles the plugin's other sets already hold. Returns the styles, or a plain sentence saying why not.
 *
 * @internal
 */
export function checkTextStyles(raw, others = 0) {
    const bad = (message) => ({ ok: false, message });
    if (!Array.isArray(raw))
        return bad('Text styles must be a list.');
    if (raw.length + others > MAX_TEXT_STYLES) {
        return bad(`A plugin may set at most ${MAX_TEXT_STYLES} text styles.`);
    }
    const num = (v, min, max) => typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max;
    const styles = [];
    for (const item of raw) {
        const m = (typeof item === 'object' && item !== null ? item : {});
        if (!num(m.from, 0, Number.MAX_SAFE_INTEGER) ||
            !num(m.to, 0, Number.MAX_SAFE_INTEGER) ||
            m.to <= m.from) {
            return bad('A text style needs a range: whole numbers with `to` after `from`.');
        }
        const style = { from: m.from, to: m.to };
        if (m.scope !== undefined) {
            if (m.scope !== 'line' && m.scope !== 'text')
                return bad('A text style’s scope is line or text.');
            style.scope = m.scope;
        }
        const lineOnly = style.scope === 'line';
        if (m.face !== undefined) {
            if (m.face !== 'typewriter' || !lineOnly)
                return bad('A text style’s face is typewriter, on a line style.');
            style.face = 'typewriter';
        }
        if (m.indent !== undefined) {
            if (!num(m.indent, 0, 120) || !lineOnly)
                return bad('A line style’s indent is a whole number from 0 to 120.');
            style.indent = m.indent;
        }
        if (m.width !== undefined) {
            if (!num(m.width, 1, 200) || !lineOnly)
                return bad('A line style’s width is a whole number from 1 to 200.');
            style.width = m.width;
        }
        if (m.align !== undefined) {
            if ((m.align !== 'left' && m.align !== 'center' && m.align !== 'right') || !lineOnly) {
                return bad('A line style’s align is left, center, or right.');
            }
            style.align = m.align;
        }
        if (m.weight !== undefined) {
            if (m.weight !== 'bold')
                return bad('A text style’s weight is bold.');
            style.weight = 'bold';
        }
        if (m.caps !== undefined) {
            if (typeof m.caps !== 'boolean')
                return bad('A text style’s caps is true or false.');
            style.caps = m.caps;
        }
        if (m.dim !== undefined) {
            if (m.dim !== true && m.dim !== false && m.dim !== 'off-caret') {
                return bad('A text style’s dim is true, false, or off-caret.');
            }
            style.dim = m.dim;
        }
        if (m.accent !== undefined) {
            if ((m.accent !== 'stress' && m.accent !== 'slack') || lineOnly) {
                return bad('A text style’s accent is stress or slack, on a text style.');
            }
            style.accent = m.accent;
        }
        if (m.tone !== undefined) {
            if (!TEXT_TONES.includes(m.tone) || lineOnly) {
                return bad(`A text style’s tone is one of ${TEXT_TONES.join(', ')}, on a text style.`);
            }
            style.tone = m.tone;
        }
        styles.push(style);
    }
    return { ok: true, styles };
}
/** At most this many line notes per plugin, across all its sets (API 0.87.0). */
export const MAX_LINE_NOTES = 5000;
/** The longest line note, in characters (API 0.87.0). */
export const MAX_LINE_NOTE_LENGTH = 16;
/**
 * Checks the notes handed to `api.editor.setLineNotes` and copies them, cutting each text to one line of at most `MAX_LINE_NOTE_LENGTH` characters. `others` is how many notes the plugin's other sets hold.
 *
 * @internal
 */
export function checkLineNotes(raw, others = 0) {
    const bad = (message) => ({ ok: false, message });
    if (!Array.isArray(raw))
        return bad('Line notes must be a list.');
    if (raw.length + others > MAX_LINE_NOTES) {
        return bad(`A plugin may set at most ${MAX_LINE_NOTES} line notes.`);
    }
    const notes = [];
    for (const item of raw) {
        const m = (typeof item === 'object' && item !== null ? item : {});
        if (typeof m.at !== 'number' || !Number.isInteger(m.at) || m.at < 0) {
            return bad('A line note needs `at`, a whole number offset into the text.');
        }
        if (typeof m.text !== 'string')
            return bad('A line note needs `text`.');
        const text = Array.from(m.text.replace(/\s+/g, ' '))
            .filter((c) => c >= ' ' && c !== '\u007f')
            .join('')
            .trim()
            .slice(0, MAX_LINE_NOTE_LENGTH);
        const note = { at: m.at, text };
        if (m.tone !== undefined) {
            if (m.tone !== 'muted' && m.tone !== 'accent' && m.tone !== 'flag') {
                return bad('A line note’s tone is muted, accent, or flag.');
            }
            note.tone = m.tone;
        }
        if (text !== '')
            notes.push(note);
    }
    return { ok: true, notes };
}
/** At most this many options in one completion list (Story 53.4). */
export const MAX_COMPLETION_OPTIONS = 30;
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
export function checkKeyEdit(raw, length) {
    if (typeof raw !== 'object' || raw === null)
        return null;
    const m = raw;
    if (!Array.isArray(m.changes) || m.changes.length === 0)
        return null;
    const changes = [];
    for (const c of m.changes) {
        if (typeof c !== 'object' || c === null)
            return null;
        changes.push({ from: c.from, to: c.to, text: c.text });
    }
    try {
        checkTextChanges(changes, length);
    }
    catch {
        return null;
    }
    const edit = { changes };
    if (m.caret !== undefined) {
        if (typeof m.caret !== 'number' || !Number.isInteger(m.caret) || m.caret < 0)
            return null;
        edit.caret = m.caret;
    }
    return edit;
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
export function checkCompletionList(raw, head) {
    if (typeof raw !== 'object' || raw === null)
        return null;
    const m = raw;
    if (typeof m.from !== 'number' || !Number.isInteger(m.from) || m.from < 0 || m.from > head) {
        return null;
    }
    if (!Array.isArray(m.options))
        return null;
    const options = [];
    for (const o of m.options) {
        if (typeof o !== 'object' || o === null || typeof o.label !== 'string' || o.label === '') {
            continue;
        }
        const option = { label: o.label.slice(0, MAX_VIEW_TEXT) };
        if (typeof o.detail === 'string' && o.detail !== '')
            option.detail = o.detail.slice(0, 80);
        if (typeof o.insert === 'string')
            option.insert = o.insert;
        options.push(option);
        if (options.length >= MAX_COMPLETION_OPTIONS)
            break;
    }
    return options.length === 0 ? null : { from: m.from, options };
}
/**
 * True for a source that names a remote resource: an `http:`/`https:` URL or a
 * protocol-relative `//host/…` one. Such a source never loads directly; it goes through
 * `api.resources.imageSource` (AD-16).
 *
 * @internal
 */
export function isRemoteSource(src) {
    const s = src.trim();
    if (s.startsWith('//'))
        return true;
    return /^https?:/i.test(s);
}
/**
 * True for a source that names a file relative to the document, like `cat.png` or
 * `../assets/My%20Cat.jpg`: no scheme, not absolute (`/`, `\`, `~`), not a bare fragment or
 * query. Such an image loads only through the kernel's scope-checked document scheme (FR-62,
 * AD-6); absolute paths and `file:` never load.
 *
 * @internal
 */
export function isRelativeSource(src) {
    const s = src.trim();
    if (s === '' || isRemoteSource(s))
        return false;
    if (/^[/\\~#?]/.test(s))
        return false;
    return !/^[a-z][a-z0-9+.-]*:/i.test(s);
}
/** The largest image `api.vault.saveImage` accepts, in bytes (FR-62). */
export const MAX_IMAGE_BYTES = 25 * 1024 * 1024;
/** The largest file `api.vault.saveAttachment` accepts, in bytes (Story 13.4). */
export const MAX_ATTACHMENT_BYTES = 100 * 1024 * 1024;
/** The most ranges `SpeechReadOptions.skip` takes. Added in 0.86.0. */
export const MAX_READ_SKIPS = 5000;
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
};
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
};
/** Chat error codes a plugin can see from `api.chat` (Epic 33). Added in 0.59.0. */
export const CHAT_ERROR = {
    /** `open` named a skill that is not this plugin's own or one of the writer's. */
    skillNotAllowed: 'chat/skill-not-allowed'
};
/** The most text one model-tool call may hand back to the model: 20 KB. */
export const MAX_MODEL_TOOL_RESULT = 20 * 1024;
/** The most model-tool calls one ask may make. */
export const MAX_MODEL_TOOL_CALLS = 5;
/** How long the kernel waits for a `PromptContextHandler` before sending without it (ms). */
export const PROMPT_CONTEXT_TIMEOUT_MS = 1500;
/** Error codes for `api.voiceEdits` (Epic 112, 0.97.0). */
export const VOICE_EDITS_ERROR = {
    /** The manifest does not say `needs: ["voiceEdits"]`. */
    undeclared: 'voice-edits/undeclared',
    /** No project folder is open, so no edits are kept. */
    noProject: 'voice-edits/no-project',
    /** A voice id or option that is not allowed. */
    invalid: 'voice-edits/invalid'
};
/** The most edits one `api.voiceEdits.list` call returns. */
export const MAX_VOICE_EDITS_LIST = 500;
/** The longest block text the kernel keeps (longer is cut at a line break). */
export const MAX_CONTEXT_BLOCK_LENGTH = 12000;
/** How long the kernel waits for a context provider (ms). */
export const CONTEXT_PROVIDER_TIMEOUT_MS = 3000;
/** The longest `RewriteMark.note` kept (longer is cut). */
export const MAX_REWRITE_MARK_NOTE = 60;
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
};
/** Error codes for `api.widgets` and a widget package (Epic 90, 0.88.0). */
export const WIDGET_ERROR = {
    /** A widget wrote to the project without `writes: true` in its manifest entry. */
    readOnly: 'widget/read-only',
    /** A widget id the plugin's manifest does not declare. */
    undeclared: 'widget/undeclared',
    /** A card view with a `DomView` or a malformed row. */
    badView: 'widget/bad-view'
};
/** The most text `api.sources.read` returns: 1 MB. */
export const MAX_SOURCE_READ_BYTES = 1024 * 1024;
/** `api.sources.search` returns at most this many hits. */
export const MAX_SOURCE_HITS = 50;
/** The most bytes a request body or a `bytes` response may hold (a book's files, an EPUB). */
export const MAX_NET_BYTES = 100 * 1024 * 1024;
/** The most addresses one `api.net.requestAccess` call may ask about. Added in 0.73.0. */
export const MAX_NET_ACCESS_URLS = 200;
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
};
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
};
/** The most serialized bytes one `api.projectData` key holds. */
export const MAX_PROJECT_DATA_KEY_BYTES = 1_000_000;
/** The most serialized bytes one plugin's project data holds in a project. */
export const MAX_PROJECT_DATA_PLUGIN_BYTES = 20_000_000;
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
};
/** The most serialized bytes one `api.projectFolder` file holds. */
export const MAX_PROJECT_FOLDER_FILE_BYTES = 1_000_000;
/** The most serialized bytes one plugin's project folder holds. */
export const MAX_PROJECT_FOLDER_TOTAL_BYTES = 20_000_000;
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
};
/** The most serialized bytes one saved report holds. */
export const MAX_REPORT_BYTES = 2_000_000;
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
};
/** Why an `api.web` or `api.render` call was refused. */
export const WEB_ERROR = {
    /** The site is not one the plugin's manifest declares in `contributes.webSites`. */
    undeclaredSite: 'web/undeclared-site',
    /** The address is not on one of the site's declared domains (or is not https). */
    undeclaredDomain: 'web/undeclared-domain',
    /** The window could not be opened. */
    failed: 'web/failed'
};
/** Why `api.render.tableToPng` refused. */
export const RENDER_ERROR = {
    /** The text is not one markdown table, or is too large. */
    badTable: 'render/bad-table',
    /** The picture could not be drawn. */
    failed: 'render/failed'
};
/** The most characters of markdown `api.render.tableToPng` takes. */
export const MAX_TABLE_CHARS = 100_000;
/** The most HTML, CSS, and font bytes one `api.export.exportPdf` call takes. */
export const MAX_PDF_BYTES = 32 * 1024 * 1024;
/** Why an `api.clipboard` call was refused. */
export const CLIPBOARD_ERROR = {
    /** The text or HTML is not a string, or is over `MAX_CLIPBOARD_BYTES`. */
    invalid: 'clipboard/invalid',
    /** `writeImage` was given a path that is not an image inside the open project. */
    badImage: 'clipboard/bad-image',
    /** The system clipboard could not be read or written. */
    failed: 'clipboard/failed'
};
/** The most text or HTML `api.clipboard.write` takes, in characters. */
export const MAX_CLIPBOARD_BYTES = 16 * 1024 * 1024;
/**
 * The most one-shot sounds one plugin may have playing at once; the oldest is cut (Story 28.2).
 * A plugin's loops are kept apart from this count (Story 48.5).
 */
export const MAX_PLUGIN_SOUNDS = 8;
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
export const NEAR_LINE_END_CHARS = 8;
/** The most commits one `api.history.log` call returns. */
export const MAX_HISTORY_LOG = 5000;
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
};
/** The longest `api.notify` message (one plain sentence) and action label (Story 9.20, AD-21). */
export const MAX_NOTICE_MESSAGE = 200;
export const MAX_NOTICE_ACTION_LABEL = 24;
/** How many notices one plugin may raise in a minute; the rest are dropped (Story 9.20, AD-21). */
export const NOTICE_LIMIT_PER_MINUTE = 3;
/** The fewest minutes between a widget's timed refreshes. */
export const WIDGET_MINUTES_MIN = 5;
/** The most minutes between a widget's timed refreshes (one day). */
export const WIDGET_MINUTES_MAX = 1440;
/**
 * Checks the rows handed to `api.widgets.setView` and copies them. Returns null when a row is
 * malformed. Rows are list items; a `DomView` is not accepted.
 *
 * @internal
 */
export function cleanWidgetRows(raw) {
    if (!Array.isArray(raw))
        return null;
    const view = cleanSurfaceView({ kind: 'list', items: raw });
    return view !== null && view.kind === 'list' ? view.items : null;
}
/** Bounds on a view: only a guard against runaway input. */
export const MAX_VIEW_ITEMS = 20000;
export const MAX_VIEW_DEPTH = 32;
/** The longest label, detail, empty-state text, or ID the kernel draws; only a runaway guard. */
export const MAX_VIEW_TEXT = 1000;
const viewText = (value) => typeof value === 'string' && value.length <= MAX_VIEW_TEXT;
/** A row's marks: `[from, to]` integer pairs with `0 <= from <= to`; null when malformed. */
function marksOf(raw) {
    if (!Array.isArray(raw) || raw.length > MAX_VIEW_TEXT)
        return null;
    const out = [];
    for (const mark of raw) {
        if (!Array.isArray(mark) || mark.length !== 2)
            return null;
        const [from, to] = mark;
        if (!Number.isInteger(from) || !Number.isInteger(to))
            return null;
        if (from < 0 || to < from)
            return null;
        out.push([from, to]);
    }
    return out;
}
/** A card label: non-empty text up to 40 characters, and a color of 1 to 6 or none. */
function cardLabelOf(raw) {
    if (typeof raw !== 'object' || raw === null)
        return null;
    const r = raw;
    if (typeof r.text !== 'string' || r.text === '' || r.text.length > 40)
        return null;
    if (r.color === undefined)
        return { text: r.text };
    if (typeof r.color !== 'number' || ![1, 2, 3, 4, 5, 6].includes(r.color))
        return null;
    return { text: r.text, color: r.color };
}
/** Card tags: strings up to 40 characters; only the first `MAX_CARD_TAGS` are kept. */
function cardTagsOf(raw) {
    if (!Array.isArray(raw) || raw.length > 50)
        return null;
    const out = [];
    for (const t of raw) {
        if (typeof t !== 'string' || t.length > 40)
            return null;
        if (t !== '')
            out.push(t);
    }
    return out.slice(0, MAX_CARD_TAGS);
}
function viewItemsOf(raw, depth, count) {
    if (!Array.isArray(raw) || depth > MAX_VIEW_DEPTH)
        return null;
    const out = [];
    for (const item of raw) {
        if (typeof item !== 'object' || item === null)
            return null;
        const r = item;
        if (typeof r.id !== 'string' || r.id === '' || typeof r.label !== 'string')
            return null;
        if (++count.n > MAX_VIEW_ITEMS)
            return null;
        if (r.group !== undefined && typeof r.group !== 'boolean')
            return null;
        if (r.expanded !== undefined && typeof r.expanded !== 'boolean')
            return null;
        if (r.opens !== undefined && typeof r.opens !== 'boolean')
            return null;
        if (r.keepsPanel !== undefined && typeof r.keepsPanel !== 'boolean')
            return null;
        if (r.hideActions !== undefined && !hiddenIdsOk(r.hideActions))
            return null;
        if (r.button !== undefined && typeof r.button !== 'boolean')
            return null;
        if (r.meter !== undefined && (typeof r.meter !== 'number' || Number.isNaN(r.meter)))
            return null;
        if (r.kind !== undefined && r.kind !== 'file' && r.kind !== 'image' && r.kind !== 'folder') {
            return null;
        }
        if (r.detail !== undefined && !viewText(r.detail))
            return null;
        if (r.image !== undefined && (typeof r.image !== 'string' || r.image.length > 500)) {
            return null;
        }
        if (r.synopsis !== undefined && (typeof r.synopsis !== 'string' || r.synopsis.length > 4000)) {
            return null;
        }
        const cardLabel = r.cardLabel === undefined ? undefined : cardLabelOf(r.cardLabel);
        if (cardLabel === null)
            return null;
        const tags = r.tags === undefined ? undefined : cardTagsOf(r.tags);
        if (tags === null)
            return null;
        if (r.editable !== undefined) {
            if (typeof r.editable !== 'object' || r.editable === null)
                return null;
            const e = r.editable.synopsis;
            if (e !== undefined && typeof e !== 'boolean')
                return null;
        }
        const marks = r.marks === undefined ? undefined : marksOf(r.marks);
        if (marks === null)
            return null;
        if (r.checked !== undefined && typeof r.checked !== 'boolean')
            return null;
        const clean = { id: r.id, label: r.label };
        if (typeof r.checked === 'boolean')
            clean.checked = r.checked;
        if (r.group === true)
            clean.group = true;
        if (typeof r.expanded === 'boolean')
            clean.expanded = r.expanded;
        if (r.kind !== undefined)
            clean.kind = r.kind;
        if (r.opens === false)
            clean.opens = false;
        if (r.keepsPanel === true)
            clean.keepsPanel = true;
        if (r.button === true)
            clean.button = true;
        // Row roles (0.81.0): an unknown role is dropped, not an error; a role row opens only when it says so.
        if (typeof r.role === 'string' && VIEW_ITEM_ROLES.includes(r.role)) {
            clean.role = r.role;
            if (r.opens === true)
                clean.opens = true;
        }
        if (typeof r.section === 'string' && r.section !== '' && r.section.length <= 200) {
            clean.section = r.section;
        }
        if (r.button === true && r.inline === true) {
            clean.inline = true;
            if (r.primary === true)
                clean.primary = true;
        }
        // A second opinion offer (0.98.0): the kernel draws the button and owns the press; a bad offer is dropped.
        const offer = secondOpinionOf(r.secondOpinion);
        if (offer !== null) {
            clean.secondOpinion = offer;
            clean.button = true;
            clean.label = SECOND_OPINION_LABEL;
            clean.keepsPanel = true;
            delete clean.group;
            delete clean.children;
            delete clean.role;
            delete clean.opens;
        }
        if (typeof r.meter === 'number')
            clean.meter = Math.min(1, Math.max(0, r.meter));
        if (Array.isArray(r.hideActions) && r.hideActions.length > 0) {
            clean.hideActions = [...r.hideActions];
        }
        if (typeof r.detail === 'string')
            clean.detail = r.detail;
        if (typeof r.image === 'string' && r.image !== '')
            clean.image = r.image;
        if (marks !== undefined)
            clean.marks = marks;
        if (typeof r.synopsis === 'string' && r.synopsis !== '')
            clean.synopsis = r.synopsis;
        if (cardLabel !== undefined)
            clean.cardLabel = cardLabel;
        if (tags !== undefined && tags.length > 0)
            clean.tags = tags;
        if (r.editable?.synopsis === true) {
            clean.editable = { synopsis: true };
        }
        if (r.depth !== undefined) {
            if (typeof r.depth !== 'number' || Number.isNaN(r.depth))
                return null;
            const level = Math.min(MAX_LIST_DEPTH, Math.max(0, Math.trunc(r.depth)));
            if (level > 0)
                clean.depth = level;
        }
        if (r.children !== undefined) {
            const children = viewItemsOf(r.children, depth + 1, count);
            if (children === null)
                return null;
            clean.children = children;
        }
        out.push(clean);
    }
    return out;
}
/** The label the kernel draws on a row that carries a `secondOpinion` offer. */
export const SECOND_OPINION_LABEL = 'Second opinion';
/** The most text of an offer's work, ask, and context. */
export const SECOND_OPINION_MAX = { work: 30000, request: 2000, context: 6000 };
function secondOpinionOf(raw) {
    if (typeof raw !== 'object' || raw === null)
        return null;
    const r = raw;
    if (typeof r.work !== 'string' || r.work.trim() === '')
        return null;
    if (typeof r.request !== 'string')
        return null;
    if (r.context !== undefined && typeof r.context !== 'string')
        return null;
    const offer = {
        request: r.request.slice(0, SECOND_OPINION_MAX.request),
        work: r.work.slice(0, SECOND_OPINION_MAX.work)
    };
    if (typeof r.context === 'string' && r.context !== '') {
        offer.context = r.context.slice(0, SECOND_OPINION_MAX.context);
    }
    return offer;
}
/** A list of row action IDs a view hides (at most 100, each short text). */
function hiddenIdsOk(raw) {
    return Array.isArray(raw) && raw.length <= 100 && raw.every((id) => viewText(id) && id !== '');
}
function emptyStateOf(raw) {
    if (typeof raw !== 'object' || raw === null)
        return null;
    const r = raw;
    if (!viewText(r.text))
        return null;
    if (r.action === undefined)
        return { text: r.text };
    if (typeof r.action !== 'object' || r.action === null)
        return null;
    const a = r.action;
    if (!viewText(a.id) || a.id === '' || !viewText(a.label) || a.label === '')
        return null;
    return { text: r.text, action: { id: a.id, label: a.label } };
}
const FORM_FIELD_TYPES = [
    'text',
    'longtext',
    'number',
    'date',
    'choice',
    'tags',
    'toggle',
    'document',
    'checklist'
];
/** The most fields one form may have. */
const MAX_FORM_FIELDS = 100;
const MAX_DIFF_SEGMENTS = 20000;
function formValueOk(type, value, options) {
    switch (type) {
        case 'number':
            return value === null || (typeof value === 'number' && Number.isFinite(value));
        case 'tags':
        case 'checklist':
            return Array.isArray(value) && value.every((t) => viewText(t));
        case 'toggle':
            return typeof value === 'boolean';
        case 'document':
            return value === null || viewText(value);
        case 'choice':
            return viewText(value) && (value === '' || (options ?? []).some((o) => o.value === value));
        default:
            return viewText(value);
    }
}
function cleanFormView(v) {
    if (!Array.isArray(v.fields) || v.fields.length > MAX_FORM_FIELDS)
        return null;
    const ids = new Set();
    const fields = [];
    for (const raw of v.fields) {
        if (typeof raw !== 'object' || raw === null)
            return null;
        const f = raw;
        if (!viewText(f.id) || f.id === '' || ids.has(f.id))
            return null;
        ids.add(f.id);
        if (typeof f.type !== 'string' || !FORM_FIELD_TYPES.includes(f.type))
            return null;
        if (!viewText(f.label))
            return null;
        let options;
        if (f.options !== undefined) {
            if (!Array.isArray(f.options))
                return null;
            options = [];
            for (const o of f.options) {
                if (typeof o !== 'object' || o === null)
                    return null;
                const ov = o;
                if (!viewText(ov.value) || !viewText(ov.label))
                    return null;
                options.push({ value: ov.value, label: ov.label });
            }
        }
        if (f.type === 'choice' && options === undefined)
            return null;
        if (!formValueOk(f.type, f.value, options))
            return null;
        const clean = {
            id: f.id,
            type: f.type,
            label: f.label,
            value: Array.isArray(f.value) ? [...f.value] : f.value
        };
        for (const key of ['hint', 'error', 'placeholder', 'hintAction']) {
            const text = f[key];
            if (text === undefined)
                continue;
            if (!viewText(text))
                return null;
            if (text !== '')
                clean[key] = text;
        }
        if (options !== undefined)
            clean.options = options;
        if (f.type === 'checklist') {
            const items = [];
            const seen = new Set();
            const raws = f.items === undefined ? [] : f.items;
            if (!Array.isArray(raws))
                return null;
            if (raws.length > MAX_CHECKLIST_ITEMS) {
                const cut = `Showing the first ${MAX_CHECKLIST_ITEMS.toLocaleString('en-US')} of ${raws.length.toLocaleString('en-US')}.`;
                clean.hint = clean.hint === undefined ? cut : `${clean.hint} ${cut}`;
            }
            for (const rawItem of raws.slice(0, MAX_CHECKLIST_ITEMS)) {
                if (typeof rawItem !== 'object' || rawItem === null)
                    return null;
                const it = rawItem;
                if (!viewText(it.value) || !viewText(it.label) || seen.has(it.value))
                    return null;
                seen.add(it.value);
                const item = { value: it.value, label: it.label };
                for (const key of ['group', 'detail']) {
                    const text = it[key];
                    if (text === undefined)
                        continue;
                    if (!viewText(text))
                        return null;
                    if (text !== '')
                        item[key] = text;
                }
                items.push(item);
            }
            clean.items = items;
            // A ticked value no item has is dropped, as a stale pick.
            clean.value = clean.value.filter((v) => seen.has(v));
            if (f.open !== undefined) {
                if (!Array.isArray(f.open) || !f.open.every((g) => viewText(g)))
                    return null;
                clean.open = [...f.open];
            }
        }
        if (f.action !== undefined) {
            if (typeof f.action !== 'object' || f.action === null)
                return null;
            const a = f.action;
            if (!viewText(a.id) || a.id === '' || !viewText(a.label) || a.label === '')
                return null;
            clean.action = { id: a.id, label: a.label };
        }
        if (f.suggestions !== undefined) {
            // Suggestions that don't fit are left out; the field itself still draws (Story 51.2).
            try {
                const values = cleanFieldSuggestions(f.suggestions);
                if (values.length > 0)
                    clean.suggestions = values;
            }
            catch {
                // dropped
            }
        }
        fields.push(clean);
    }
    const form = { kind: 'form', fields };
    if (v.submitLabel !== undefined) {
        if (!viewText(v.submitLabel))
            return null;
        if (v.submitLabel !== '')
            form.submitLabel = v.submitLabel;
    }
    if (v.note !== undefined) {
        if (!viewText(v.note))
            return null;
        form.note = v.note;
    }
    if (v.noteAction !== undefined) {
        const a = v.noteAction;
        if (typeof a !== 'object' ||
            a === null ||
            !viewText(a.id) ||
            a.id === '' ||
            !viewText(a.label) ||
            a.label === '') {
            return null;
        }
        form.noteAction = { id: a.id, label: a.label };
    }
    return form;
}
const MAX_READ_SECTIONS = 500;
const MAX_READ_CHARS = 3_000_000;
function cleanReadView(v) {
    if (!Array.isArray(v.sections) || v.sections.length > MAX_READ_SECTIONS)
        return null;
    const sections = [];
    const ids = new Set();
    let chars = 0;
    for (const raw of v.sections) {
        if (typeof raw !== 'object' || raw === null)
            return null;
        const sec = raw;
        if (!viewText(sec.id) || sec.id === '' || ids.has(sec.id))
            return null;
        ids.add(sec.id);
        if (typeof sec.markdown !== 'string')
            return null;
        chars += sec.markdown.length;
        if (chars > MAX_READ_CHARS)
            return null;
        const clean = { id: sec.id, markdown: sec.markdown };
        if (sec.title !== undefined) {
            if (!viewText(sec.title))
                return null;
            if (sec.title !== '')
                clean.title = sec.title;
        }
        sections.push(clean);
    }
    return { kind: 'read', sections };
}
function cleanPrompterView(v) {
    if (!Array.isArray(v.blocks) || v.blocks.length > MAX_PROMPTER_BLOCKS)
        return null;
    const wpm = v.wordsPerMinute;
    if (typeof wpm !== 'number' || !Number.isFinite(wpm))
        return null;
    if (wpm < PROMPTER_WPM.min || wpm > PROMPTER_WPM.max)
        return null;
    const blocks = [];
    const ids = new Set();
    let chars = 0;
    for (const raw of v.blocks) {
        if (typeof raw !== 'object' || raw === null)
            return null;
        const b = raw;
        if (!viewText(b.id) || b.id === '' || ids.has(b.id))
            return null;
        ids.add(b.id);
        if (typeof b.text !== 'string')
            return null;
        chars += b.text.length;
        if (chars > MAX_PROMPTER_CHARS)
            return null;
        const clean = { id: b.id, text: b.text };
        if (b.label !== undefined) {
            if (!viewText(b.label))
                return null;
            if (b.label !== '')
                clean.label = b.label;
        }
        blocks.push(clean);
    }
    const view = { kind: 'prompter', blocks, wordsPerMinute: Math.round(wpm) };
    if (v.startAt !== undefined) {
        if (typeof v.startAt !== 'string' || !ids.has(v.startAt))
            return null;
        view.startAt = v.startAt;
    }
    return view;
}
function cleanDiffView(v) {
    if (!Array.isArray(v.segments) || v.segments.length > MAX_DIFF_SEGMENTS)
        return null;
    const segments = [];
    for (const raw of v.segments) {
        if (typeof raw !== 'object' || raw === null)
            return null;
        const seg = raw;
        if (seg.kind !== 'equal' && seg.kind !== 'insert' && seg.kind !== 'delete')
            return null;
        if (typeof seg.text !== 'string')
            return null;
        const clean = { kind: seg.kind, text: seg.text };
        if (seg.id !== undefined) {
            if (!viewText(seg.id))
                return null;
            if (seg.id !== '' && seg.kind !== 'equal')
                clean.id = seg.id;
        }
        segments.push(clean);
    }
    const diff = { kind: 'diff', segments };
    if (v.note !== undefined) {
        if (!viewText(v.note))
            return null;
        diff.note = v.note;
    }
    return diff;
}
/**
 * Checks a header handed to `api.surfaces.setHeader` and copies it (Story 87.1). Returns null
 * when it is malformed: a title of 1 to 120 characters, a detail of at most 120, a switch of 2 to
 * 4 options whose `value` is one of them, at most 4 actions, and unique IDs throughout.
 *
 * @internal
 */
export function cleanSurfaceHeader(raw) {
    if (typeof raw !== 'object' || raw === null)
        return null;
    const h = raw;
    if (typeof h.title !== 'string' || h.title.trim() === '' || h.title.length > 120)
        return null;
    const out = { title: h.title };
    const ids = new Set();
    const label = (v) => typeof v === 'string' && v.trim() !== '' && v.length <= 60;
    const id = (v) => typeof v === 'string' && v !== '' && v.length <= 80 && !ids.has(v);
    if (h.detail !== undefined) {
        if (typeof h.detail !== 'string' || h.detail.length > 120)
            return null;
        out.detail = h.detail;
    }
    if (h.switch !== undefined) {
        const sw = h.switch;
        if (typeof sw !== 'object' || sw === null)
            return null;
        if (!Array.isArray(sw.options) || sw.options.length < 2 || sw.options.length > 4)
            return null;
        const options = [];
        for (const o of sw.options) {
            const opt = o;
            if (typeof opt !== 'object' || opt === null || !id(opt.id) || !label(opt.label))
                return null;
            ids.add(opt.id);
            options.push({ id: opt.id, label: opt.label });
        }
        if (typeof sw.value !== 'string' || !options.some((o) => o.id === sw.value))
            return null;
        out.switch = { options, value: sw.value };
    }
    if (h.actions !== undefined) {
        if (!Array.isArray(h.actions) || h.actions.length > 4)
            return null;
        const actions = [];
        for (const a of h.actions) {
            const act = a;
            if (typeof act !== 'object' || act === null || !id(act.id) || !label(act.label))
                return null;
            ids.add(act.id);
            const entry = { id: act.id, label: act.label };
            if (act.icon !== undefined) {
                if (typeof act.icon !== 'string' || act.icon === '' || act.icon.length > 40)
                    return null;
                entry.icon = act.icon;
            }
            actions.push(entry);
        }
        out.actions = actions;
    }
    return out;
}
/**
 * Checks a view handed to `api.surfaces.setView` and copies it, so later mutation by the plugin
 * changes nothing. Returns null when it is malformed. A DOM view is returned as given.
 *
 * @internal
 */
export function cleanSurfaceView(raw) {
    if (typeof raw !== 'object' || raw === null)
        return null;
    const v = raw;
    if (v.kind === 'dom') {
        if (typeof v.mount !== 'function')
            return null;
        for (const key of ['filter', 'move', 'activate']) {
            if (v[key] !== undefined && typeof v[key] !== 'function')
                return null;
        }
        return raw;
    }
    if (v.kind === 'form')
        return cleanFormView(v);
    if (v.kind === 'diff')
        return cleanDiffView(v);
    if (v.kind === 'read')
        return cleanReadView(v);
    if (v.kind === 'prompter')
        return cleanPrompterView(v);
    if (v.kind === 'split') {
        const list = cleanSurfaceView(v.list);
        const detail = cleanSurfaceView(v.detail);
        if (list === null || detail === null || list.kind === 'dom' || list.kind === 'split') {
            return null;
        }
        if (list.kind === 'form' ||
            list.kind === 'diff' ||
            list.kind === 'read' ||
            list.kind === 'prompter' ||
            detail.kind === 'prompter' ||
            detail.kind === 'split') {
            return null;
        }
        return { kind: 'split', list, detail };
    }
    if (v.kind !== 'list' && v.kind !== 'tree')
        return null;
    const items = viewItemsOf(v.items, 0, { n: 0 });
    if (items === null)
        return null;
    if (v.selectedId !== undefined && typeof v.selectedId !== 'string')
        return null;
    const view = { kind: v.kind, items };
    if (typeof v.selectedId === 'string')
        view.selectedId = v.selectedId;
    if (v.layout !== undefined && v.layout !== 'rows' && v.layout !== 'cards')
        return null;
    if (v.layout === 'cards')
        view.layout = 'cards';
    if (v.cardsWhenNarrow !== undefined && typeof v.cardsWhenNarrow !== 'boolean')
        return null;
    if (v.cardsWhenNarrow === true && v.layout === 'cards')
        view.cardsWhenNarrow = true;
    if (v.reorderable !== undefined && typeof v.reorderable !== 'boolean')
        return null;
    if (v.reorderable === true)
        view.reorderable = true;
    if (v.rootHideActions !== undefined && !hiddenIdsOk(v.rootHideActions))
        return null;
    if (Array.isArray(v.rootHideActions) && v.rootHideActions.length > 0) {
        view.rootHideActions = [...v.rootHideActions];
    }
    if (v.empty !== undefined) {
        const empty = emptyStateOf(v.empty);
        if (empty === null)
            return null;
        view.empty = empty;
    }
    if (v.input !== undefined) {
        if (typeof v.input !== 'object' || v.input === null)
            return null;
        const i = v.input;
        if (!viewText(i.placeholder) || !viewText(i.value))
            return null;
        view.input = { placeholder: i.placeholder, value: i.value };
    }
    if (v.note !== undefined) {
        if (!viewText(v.note))
            return null;
        view.note = v.note;
    }
    if (v.noteAction !== undefined) {
        const a = v.noteAction;
        if (typeof a !== 'object' ||
            a === null ||
            !viewText(a.id) ||
            a.id === '' ||
            !viewText(a.label) ||
            a.label === '') {
            return null;
        }
        view.noteAction = { id: a.id, label: a.label };
    }
    return view;
}
/**
 * Checks items handed to `api.palette.setItems` and copies them (at most `MAX_VIEW_ITEMS`).
 * Returns null when they are malformed.
 *
 * @internal
 */
export function cleanPaletteItems(raw) {
    if (!Array.isArray(raw) || raw.length > MAX_VIEW_ITEMS)
        return null;
    const out = [];
    for (const item of raw) {
        if (typeof item !== 'object' || item === null)
            return null;
        const r = item;
        if (!viewText(r.id) || r.id === '' || !viewText(r.label))
            return null;
        if (r.detail !== undefined && !viewText(r.detail))
            return null;
        out.push(r.detail === undefined
            ? { id: r.id, label: r.label }
            : { id: r.id, label: r.label, detail: r.detail });
    }
    return out;
}
/** Error codes for the editor slot. */
export const EDITOR_ERROR = {
    hostTaken: 'editor/host-taken',
    badChange: 'editor/bad-change',
    unavailable: 'editor/unavailable'
};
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
};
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
};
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
};
/** `api.projects.search` returns at most this many matches in all, whatever `limit` asks for (0.95.0). */
export const MAX_PROJECT_SEARCH_MATCHES = 200;
/** The most projects one `api.projects.search` call may name (0.95.0). */
export const MAX_PROJECT_SEARCH_IDS = 50;
/** The largest file the project reader returns, in bytes. */
export const PROJECT_READER_MAX_BYTES = 1024 * 1024;
/** The most files one summary run may read; past it the summary is marked `partial`. */
export const PROJECT_READER_MAX_FILES = 2000;
/** How long one project's summary may run before the kernel gives up on it, in milliseconds. */
export const PROJECT_SUMMARY_TIMEOUT_MS = 10_000;
/** The most documents the generic count walks in one project; past it the count shows "20,000+". */
export const PROJECT_COUNT_CAP = 20_000;
/** The most characters in a group name. */
export const PROJECT_GROUP_MAX = 60;
const FIGURE_UNITS = [
    'money',
    'hours',
    'words',
    'count',
    'days',
    'rate'
];
const MONTH_KEY = /^\d{4}-(0[1-9]|1[0-2])$/;
const DAY_KEY = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
const MAX_SUMMARY_ITEMS = 500;
/**
 * Checks a summary a handler returned and copies it. Returns null when it is not the plain data
 * `ProjectSummary` describes (an unknown unit, a non-finite number, a bad date, a path that leaves
 * the project, or far too many items).
 *
 * @internal
 */
export function cleanProjectSummary(raw) {
    const isRec = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);
    const text = (v, max = 200) => typeof v === 'string' && v.trim() !== '' && v.length <= max;
    const unit = (v) => FIGURE_UNITS.includes(v);
    if (!isRec(raw) || !Array.isArray(raw.figures) || raw.figures.length > MAX_SUMMARY_ITEMS)
        return null;
    const figures = [];
    for (const f of raw.figures) {
        if (!isRec(f) || !text(f.label) || typeof f.value !== 'number' || !Number.isFinite(f.value)) {
            return null;
        }
        if (!unit(f.unit))
            return null;
        figures.push({ label: f.label, value: f.value, unit: f.unit });
    }
    const out = { figures };
    if (raw.months !== undefined) {
        if (!Array.isArray(raw.months) || raw.months.length > MAX_SUMMARY_ITEMS)
            return null;
        const months = [];
        for (const m of raw.months) {
            if (!isRec(m) || !text(m.series) || !unit(m.unit) || !isRec(m.values))
                return null;
            const values = {};
            const entries = Object.entries(m.values);
            if (entries.length > 1200)
                return null;
            for (const [key, value] of entries) {
                if (!MONTH_KEY.test(key) || typeof value !== 'number' || !Number.isFinite(value))
                    return null;
                values[key] = value;
            }
            months.push({ series: m.series, values, unit: m.unit });
        }
        out.months = months;
    }
    if (raw.due !== undefined) {
        if (!Array.isArray(raw.due) || raw.due.length > MAX_SUMMARY_ITEMS)
            return null;
        const due = [];
        for (const d of raw.due) {
            if (!isRec(d) || !text(d.title, 300) || typeof d.due !== 'string' || !DAY_KEY.test(d.due)) {
                return null;
            }
            if (!text(d.open, 1000) || d.open.startsWith('/') || d.open.split(/[\\/]/).includes('..')) {
                return null;
            }
            if (d.group !== undefined && !text(d.group))
                return null;
            due.push({
                title: d.title,
                due: d.due,
                open: d.open,
                ...(d.group === undefined ? {} : { group: d.group })
            });
        }
        out.due = due;
    }
    if (raw.partial !== undefined) {
        if (typeof raw.partial !== 'boolean')
            return null;
        if (raw.partial)
            out.partial = true;
    }
    return out;
}
// ---------------------------------------------------------------------------------------------
// The shared text numbers (Epic 121, Story 121.1; API 0.102.0): one place for how many words,
// sentences, and paragraphs a text has and how long it takes to read or say, so Word Count,
// Writing Analysis, the Scripts plugin, and the free tools page never disagree.
// ---------------------------------------------------------------------------------------------
const WORD_CHAR = /[\p{L}\p{N}]/u;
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
export function countWords(text) {
    let count = 0;
    for (const token of text.split(/\s+/))
        if (token !== '' && WORD_CHAR.test(token))
            count++;
    return count;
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
]);
const LINE_MARKER = /^\s*(?:#{1,6}\s+|[-*+]\s+|\d+[.)]\s+)/;
const CLOSERS = '"\'”’)]*_';
const isSpace = (ch) => ch === undefined || /\s/.test(ch);
/** True when the period at `at` ends an abbreviation or an initial, not a sentence. */
function abbreviationAt(src, at) {
    let start = at;
    while (start > 0 && !/\s/.test(src[start - 1]))
        start--;
    const token = src.slice(start, at).replace(/^[("'“‘[]+/, '');
    if (ABBREVIATIONS.has(token.toLowerCase()))
        return true;
    return /^\p{Lu}$/u.test(token) && token !== 'I';
}
/** Where each sentence of `src` starts and ends (offsets in `src`), trailing space trimmed. */
function sentenceSpans(src) {
    const spans = [];
    let start = 0;
    const close = (end) => {
        let s = start;
        while (s < end && /\s/.test(src[s]))
            s++;
        let e = end;
        while (e > s && /\s/.test(src[e - 1]))
            e--;
        if (e > s)
            spans.push([s, e]);
    };
    let i = 0;
    while (i < src.length) {
        const ch = src[i];
        if (ch !== '.' && ch !== '!' && ch !== '?' && ch !== '…') {
            i++;
            continue;
        }
        let j = i + 1;
        while (j < src.length && '.!?…'.includes(src[j]))
            j++;
        const runEnd = j;
        while (j < src.length && CLOSERS.includes(src[j]))
            j++;
        if (!isSpace(src[j])) {
            i = runEnd;
            continue;
        }
        const run = src.slice(i, runEnd);
        let k = j;
        while (k < src.length && /\s/.test(src[k]))
            k++;
        const next = src[k];
        const lower = next !== undefined && next !== next.toUpperCase();
        const etc = run === '.' && /\betc$/i.test(src.slice(Math.max(0, i - 4), i));
        const ends = !(run === '.' && abbreviationAt(src, i)) &&
            !(run.length > 1 && run.startsWith('.') && lower) &&
            !(run.startsWith('\u2026') && lower) &&
            !(etc && lower) &&
            !(j > runEnd && lower && /^[!?]+$/.test(run));
        if (ends) {
            close(j);
            start = j;
        }
        i = j;
    }
    close(src.length);
    return spans;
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
export function textStats(text) {
    const { frontmatter } = splitFrontmatter(text);
    const base = frontmatter.endsWith('\n') ? frontmatter.length - 1 : frontmatter.length;
    const body = text.slice(base);
    let characters = 0;
    let charactersNoSpaces = 0;
    for (const ch of body) {
        characters++;
        if (!/\s/.test(ch))
            charactersNoSpaces++;
    }
    let sentences = 0;
    let sentenceWords = 0;
    let paragraphs = 0;
    let longest = null;
    const addSentences = (from, to, stripMarker) => {
        const slice = body.slice(from, to);
        const lead = stripMarker ? (LINE_MARKER.exec(slice)?.[0].length ?? 0) : 0;
        const src = slice.slice(lead);
        let any = false;
        for (const [s, e] of sentenceSpans(src)) {
            const words = countWords(src.slice(s, e));
            if (words === 0)
                continue;
            any = true;
            sentences++;
            sentenceWords += words;
            if (longest === null || words > longest.words) {
                longest = { words, from: base + from + lead + s, to: base + from + lead + e };
            }
        }
        return any;
    };
    let blockStart = -1;
    let blockEnd = -1;
    const flush = () => {
        if (blockStart >= 0 && addSentences(blockStart, blockEnd, false))
            paragraphs++;
        blockStart = -1;
    };
    let fenced = false;
    let pos = 0;
    while (pos < body.length) {
        let lineEnd = body.indexOf('\n', pos);
        if (lineEnd < 0)
            lineEnd = body.length;
        const line = body.slice(pos, lineEnd);
        const trimmed = line.trim();
        if (/^(```|~~~)/.test(trimmed)) {
            flush();
            fenced = !fenced;
        }
        else if (fenced) {
            // code: no sentences
        }
        else if (trimmed === '' || /^([-*_])(\s*\1){2,}$/.test(trimmed)) {
            flush();
        }
        else if (/^\s*(?:#{1,6}\s|[-*+]\s|\d+[.)]\s)/.test(line)) {
            flush();
            addSentences(pos, lineEnd, true);
        }
        else {
            if (blockStart < 0)
                blockStart = pos;
            blockEnd = lineEnd;
        }
        pos = lineEnd + 1;
    }
    flush();
    return {
        words: countWords(body),
        characters,
        charactersNoSpaces,
        sentences,
        paragraphs,
        averageSentenceWords: sentences === 0 ? 0 : Math.round((sentenceWords / sentences) * 10) / 10,
        longestSentence: longest
    };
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
export function readingSeconds(words, wpm = 238) {
    const rate = Number.isFinite(wpm) && wpm > 0 ? wpm : 238;
    return Math.round((Math.max(0, words) / rate) * 60);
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
export function speakingSeconds(words, wpm = 150) {
    const rate = Number.isFinite(wpm) && wpm > 0 ? wpm : 150;
    return Math.round((Math.max(0, words) / rate) * 60);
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
export function formatDuration(seconds) {
    const minutes = Math.round(Math.max(0, seconds) / 60);
    if (minutes < 1)
        return 'Under a minute';
    if (minutes < 60)
        return `${minutes} min`;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m === 0 ? `${h} h` : `${h} h ${m} min`;
}
