# Manifests and contributions

`manifest.json` is the authority for everything you contribute (tools, commands, settings, surfaces, and so on). Code only attaches handlers to IDs the manifest declares; declaring something in code that the manifest doesn't list throws `plugin/undeclared-contribution`. Because Veneer reads the manifest alone, it can list your contributions without running your code.

```json
{
  "id": "word-goals",
  "name": "Word Goals",
  "version": "1.0.0",
  "apiVersion": "^0.112.0",
  "main": "index.js",
  "contributes": {
    "commands": [{ "id": "word-goals:show", "title": "Show Word Goals" }],
    "settings": [
      {
        "id": "word-goals:daily",
        "type": "number",
        "default": 1000,
        "label": "Daily goal",
        "description": "Words to write each day.",
        "scope": "both"
      }
    ],
    "surfaces": [
      { "id": "word-goals:panel", "title": "Goals", "icon": "target", "side": "right" }
    ]
  },
  "activationEvents": ["vault:saved"]
}
```

## Top-level fields

| Field | Meaning |
|---|---|
| `id` | Lowercase words joined by hyphens: `word-goals`. |
| `name` | Display name, used in notices. |
| `version` | Your plugin's own version. |
| `apiVersion` | `^x.y.z` or exact `x.y.z` of `@veneer/api` it was built for. |
| `main` | The bundled ES module, relative to the folder. |
| `contributes` | Everything you offer; see below. |
| `activationEvents` | Events that wake you before first use, e.g. `["vault:saved"]`. |
| `needs` | Capabilities you say you use (shown to the writer as your word, not verified). `"reports"` is required for `api.reports` and `"voiceEdits"` (API 0.97.0) for `api.voiceEdits`, which reads the edits the writer kept to AI text in one voice. |
| `ai` | `"none"`, `"optional"`, or `"required"`: how much you depend on an AI model; see [AI features](#ai-features-the-writers-switch). |
| `requiredProjectType` | A project type ID the open project must have, or a list of up to 8 IDs of which any one will do (a list is new in 0.70.0); see [project types](project-types.md). |
| `featuresMarked` | `true` on a plugin with `requiredProjectType`: its commands and tools that name no `projectType` show in every project, and marked ones only in theirs (new in 0.96.0); see [project types](project-types.md). |
| `affiliate` | `{ service, url, note? }`: the plugin's signup link to a service earns its author a commission. The details page and the plugin's own signup button say so in one plain line. Read by the host from the manifest; see shelf/README.md for the policy. |
| `projectFolder` | A lowercase-hyphen name (up to 32 characters) for a folder under `.veneer/` in the open project that only this plugin uses, such as `"notes"` (API 0.103.0). It opens `api.projectFolder`: JSON files (and, from 0.107.0, markdown files) at relative paths that may hold `/`, written atomically, kept with the project. Names Veneer keeps itself (`data`, `reports`, `skills`, `widgets`, `cache`, and others) are refused. Use `api.projectData` for a few flat keys and this for a file per document. |
| `description` | One line (at most 160 characters) shown under your name in Settings > Plugins and Browse (API 0.58.0). |
| `speech` | `{ "reason": "...", "reads": true }`: one sentence (at most 120 characters) saying why you listen or read aloud. Needed to use `api.speech`; the details page shows it as "Uses the microphone" (API 0.67.0). Add `"reads": true` for a plugin that reads the document aloud with `api.speech.read` (API 0.79.0); such a plugin does not listen unless it also says `"listens": true`, and the Speech page in Settings shows while either kind is on. `api.speech.read({ from, skip })` takes `skip`, up to 5,000 `{ from, to }` ranges of the document the reader leaves out (a script's cues; a bad list rejects with `speech/bad-skip`; API 0.86.0). |
| `programs` | `[{ "name": "git", "reason": "..." }]`: up to 8 programs the plugin runs with `api.programs`. `name` is a bare program name (no path), `reason` one sentence (at most 120 characters); the details page shows each as "Runs git on this Mac: ..." (API 0.68.0). |
| `fileKinds` | `["docx"]`: 1 to 16 lowercase extensions (no dot) of files the plugin works with. The Files panel lists files of these kinds while the plugin is on. `md`, `markdown`, and images are refused (always listed); `docx`, `csv`, `json`, `pdf`, and `epub` are allowed. A `documentTypes` extension counts without being repeated. Added in 0.76.0. |
| `documentTypes` | `[{ "extension": "fountain", "name": "Screenplay" }]`: up to 4 file types the plugin makes into documents. The file is plain text, saved and searched like markdown, with no front matter or live preview. Pair it with an editing mode that lists the extension in `extensions`, which applies to those files only. Added in 0.69.0. |

## Contributions

Contribution IDs are `<pluginId>:<name>`: `word-goals:show`. Each ID is declared once.

- **`commands`**: `{ id, title }`. They appear in the palette and can take a key in Settings > Keybindings. Attach with `api.commands.handle(id, handler)`.
- **`tools`**: selection-box tools; see [tools and results](tools-and-results.md).
- **`settings`**: see [settings](settings.md).
- **`surfaces`**: `{ id, title, icon, side?, scope?, rowActions? }`: a side panel the kernel draws from data you hand over; see [views](views.md). `icon` is a Lucide icon name; `side` is `"left"` or `"right"`; leave it out and give `scope` (`"project"` opens left, `"file"` opens right), see [Which side](views.md#which-side).
- **`topBarButtons`**: `{ id, title, icon, surface | command }`: a button the writer may turn on. It targets exactly one surface or command that you declare, and stays hidden until turned on.
- **`rowActions`**: `{ surface, id, title, input, appliesTo, key?, prompt?, verb? }`: right-click items you add to a surface another plugin owns, such as the Files panel (`surface: "files:tree"`). `input` is `"confirm"` or `"none"` (runs at once). The items show after the owner's, and you handle them with `api.surfaces.onRowAction(surface, handler)`; the handler gets the row's ID (for the Files panel, the project-relative path). Turning your plugin off removes them.
- **`rewriteMarks`**: `{ "label": "Typical AI phrasing" }` (label 1 to 40 characters; one per plugin): the plugin marks words in the selection box's rewrite options with `api.ai.onRewriteMarks`. See the "Marks on options" section of [Tools and results](tools-and-results.md).
- **`imageDestination`**: `true`: the plugin chooses where pasted and dropped images are saved, with `api.vault.onImageDestination`. It is asked with the document, the file name, and whether a site root is set; it returns `{ folder, base: 'project' | 'site' }` or `undefined` for the default. See `shelf/plugins/image-year-folder`.
- **`help`** (API 0.57.0): `{ "file": "HELP.md", "title": "My plugin" }`: your plugin's chapter in the in-app Help. `file` is a markdown file in your plugin folder (no leading `/`, no `..`, ending in `.md`); `title` defaults to your plugin's `name`. Veneer reads it only when the writer opens the chapter, so no plugin code runs and it works for a plugin that never activated. The chapter is listed under **Core plugins** or **Plugins**, found in the palette as "Help: <title>", and linked from your plugin's Settings page. A link `[New note](command:my-plugin:new-note)` renders as a button that closes Help and runs that command, with its current key after it; a command that is unknown or off shows as plain text. Only `command:` and `https:` links are live. The chapter may show the plugin's own pictures (API 0.112.0; see [Help for your plugin](#help-for-your-plugin)). A theme-only package may declare it too.
- **`tips`** (API 0.99.0): `[{ "id": "my-plugin:edge", "text": "Move the pointer to the left edge and the sidebar slides out.", "command"?, "setting"?, "projectType"? }]`: one-line tips about small things a new writer would miss, up to 40. `id` is `<pluginId>:<name>`; `text` is one plain sentence (one line, up to 200 characters). `command` names the command that does or shows the thing (a button beside the tip runs it); `setting` names a setting the tip depends on (the tip says so when it is off, with a button that opens it); `projectType` (an ID like `novel/novel`, or a list) limits the tip to those project types. A `command` or `setting` that carries your own plugin id must be declared in the same manifest, or the manifest is refused. Nothing runs from a tip: Veneer reads them from the manifest to show in Show Me, Help, and the palette.
- **`paletteProviders`**: `{ id, title }`: a list of items you feed to the palette; see [views](views.md).
- **`editingModes`, `editorHost`**: for plugins that supply the editor or an editing mode. Advanced; see `api.editor`.
- **`syntax`**: `{ id, kind, pattern, end?, hide?, token?, look?, render?, callout?, inHtml?, tint? }`: markup the editor draws for you (a `#tag`, a `%%comment%%`, `$math$`), with no code needed for plain styling. `kind` is `inline`, `line`, or `block` (a block gives `pattern` for its opening line and `end` for its closing line). `pattern` is a JavaScript regular expression source (the kernel sets the flags, and a pattern that does not compile or backtracks badly is dropped with a notice). `hide` lists capture groups to hide off the caret; `token` is a `--vn-*` or your own `--vnp-*` color; `look` is `chip`, `faint`, or `superscript`. Add `render: true` and answer `api.editor.onRenderSyntax(id, handler)` with a text, sanitized HTML or SVG, or project image view that replaces the match off the caret (`api.editor.onSyntaxClick` handles a click on it). Code, front matter, HTML comments, and link addresses are never matched, and HTML is matched only by an `inline` or `line` entry that sets `inHtml: true` (for JSX tags in an MDX page); where it matches, the core stops drawing that HTML as a widget and your dress shows on the source. `tint` (on a `block`, a `--vn-kind-*` color, no `token`, `look`, `render`, or `hide`) washes every line of the block like a callout, while the lines inside still match your other entries. Declare `activationEvents: ["app:started"]` so the plugin is loaded before the page is drawn.
- **`projectTypes`**: see [project types](project-types.md).
- **`colors`**: your own color tokens, `--vnp-<pluginId>-<id>`, each with a light and dark default; see [colors and tokens](color-tokens.md).
- **`themes`**: a light and dark pair of color values; see [colors and tokens](color-tokens.md).
- **`keybindings`**: `[{ "command": "word-goals:show", "key": "CmdOrCtrl+Shift+G" }]`. A suggestion binds nothing. It appears in Settings > Keybindings, and only when the writer accepts it does it go into their `keybindings.json`. Reserved keys (cut, copy, paste, undo, redo, print) show as unavailable.

## Tips for your plugin

A tip is one plain sentence about a small thing a writer would miss: a held key, an edge that reveals something, a setting that changes behavior. Write one to five per plugin, only for things the UI does not show. Veneer reads them from your manifest and shows them in three places: the Little things chapter in Help (grouped by plugin, with your project-type tips under their type), the command palette (rows starting with "Tip:"), and Show Me in the chat.

```json
"contributes": {
  "tips": [
    {
      "id": "my-plugin:hold-key",
      "text": "Hold Option while dragging a card to copy it instead of moving it.",
      "command": "my-plugin:open-board",
      "projectType": "my-plugin/board"
    }
  ]
}
```

Keep a tip to one line, no story or version numbers, and name a `command` or `setting` only when it exists in your manifest. A tip for a plugin that is off is not listed.

## Help for your plugin

If your plugin has anything a writer would not find from the menus, the palette, or its own Settings page (panels, project types, row actions, model tools, tools with options, syntax, sounds), give it a Help chapter. Add a `HELP.md` to the plugin folder and declare it:

```json
"contributes": { "help": { "file": "HELP.md" } }
```

Write it in plain markdown. Say what the plugin is for, how to reach each feature, and what it does not do; for a project type, say what assigning it adds and what it expects on disk. One paragraph is one line. To let the writer try a feature from the chapter, link to the command: `[New note](command:my-plugin:new-note)` becomes a button that closes Help and runs the command. Only commands your manifest declares (or the app's own) should be linked; the example plugin [`daily-notes-type`](../../../examples/plugins/daily-notes-type) shows the pattern.

**Pictures** (API 0.112.0). `![What it shows](images/name.png)` shows `images/name.png` from your plugin folder, and `images/name-dark.png` in the dark theme when it is there. Only PNG files directly in `images/`, named with letters, digits, `_`, and `-`, up to 1 MB each (aim under 150 KB). Web addresses, other folders, links (symlinks), and other plugins' files are never read, and a picture that cannot be shown leaves nothing behind. The description in the square brackets is what the chat reads instead of the picture, so say what it shows, and make sure the words around it still make sense without it.

`HELP.md` and `images/` ship in your package like any other file. The publish script warns, without refusing, about a named picture that will not show.

The publish script also warns, without refusing, when a package that contributes commands, surfaces, project types, row actions, model tools, tools, or syntax has no help.

## Seeing what is installed (API 0.60.0)

`api.plugins.list()` returns a read-only summary of every plugin and theme (`id`, `name`, `version`, `description`, `kind` of `plugin` or `theme`, `tier` of `core`, `built-in`, or `installed`, `enabled`, and `contributions`, a count per kind). `api.plugins.manifest(id)` returns one validated manifest, and rejects `plugin/unknown-plugin` for an ID nothing has. Neither returns code or files, so every plugin may call them without a permission question. Use them to check an ID is free or to copy a real pattern.

## Four small additions (API 0.61.0)

- `api.net.permission(url)` resolves `allowed`, `ask`, `declined`, or `blocked` for your plugin and that address, without sending anything and without asking. `ask` means a fetch would raise the Allow question first, so a panel can say "Waiting for you to allow example.com" instead of looking stuck. It never grants anything.
- `api.sources.search(id, query, options, signal)` takes an `AbortSignal`. Aborting rejects `canceled` and stops the folder walk at the next file.
- A list or tree view can carry `noteAction: { id, label }`, a small button after `note`; pressing it reaches `api.surfaces.onAction` with that ID. Research uses it for Stop.
- A project type can set `base: true`. Set it on a type that exists only so other types can `extend` it (the shared fields and settings of a family): the type picker never offers a base type and folder detection never assigns it. Leave it off for any type a writer might really choose. A project already set to a base type keeps working.

## Keys a plugin can use but never read (API 0.62.0)

A plugin that calls a paid service should not hold the writer's key. Declare it in the manifest and the key stays in the system keychain, in main, and only goes out with your request:

```json
"secrets": [
  { "name": "service-key", "label": "Service API key", "hosts": ["api.example.com"], "description": "Find it in your dashboard under API." }
]
```

- `contributes.secrets` entries are `{ name, label, hosts, description? }`. `hosts` are exact host names (no wildcard, port, or path; one to ten). A key for the writer's own site uses `writerHost` instead (below). `url` (0.106.0) is the page where the writer finds or makes the key (`https` only; for a `writerHost` key `{host}` stands for the host of the address the writer typed): the key prompt draws an Open the key page button that opens it in the writer's browser.
- The writer stores the key in the plugin's section of Settings > Plugins, or you ask with `api.secrets.prompt('service-key')`, which opens a small window the app draws and resolves true when a key was saved. `api.secrets.has('service-key')` says whether one is stored, without reading it.
- Use it with `api.net.fetch({ url, secretHeaders: { Authorization: { secret: 'service-key', prefix: 'Bearer ' } } })`. Main sets the header as it sends. The address must be `https:` and its host (and every redirect's) must be in `hosts`, or the call rejects `net/secret-host` and nothing is sent. A key with no stored value rejects `secrets/missing`. A header may not be in both `headers` and `secretHeaders`.
- `api.secrets.get` and `set` on a sealed name reject `secrets/sealed`. Names the manifest does not list behave as before.

**A key for the writer's own site (0.77.0).** A self-hosted blog's address is not known when you write the manifest, and WordPress wants HTTP Basic (`user:application password`). Two options cover it:

```json
"secrets": [
  { "name": "wordpress-key", "label": "WordPress application password", "writerHost": true, "form": "basic" }
]
```

- `writerHost: true` (instead of `hosts`; naming both is refused): the key prompt asks for the **Site address** above the key (https only, a bare host, no path or port; `localhost` and `*.local` only in a dev build). Main stores the host with the key, and that host is the key's only host, redirects included. Entering the key again can change it. Read the host (not secret) with `await api.secrets.host('wordpress-key')`, which is null until a key is stored.
- `form: "basic"`: the prompt shows User name and Password fields and main stores them as `user:password`. A user name can't hold a colon.
- `secretHeaders: { Authorization: { secret: 'wordpress-key', basic: true } }`: main sends `Basic ` plus the base64 of the stored value. `basic` and `prefix` together are refused. Then send to `https://${await api.secrets.host('wordpress-key')}/wp-json/wp/v2/posts`.
- `secretHeaders: { Authorization: { secret: 'ghost-key', prefix: 'Ghost ', token: 'ghost-admin' } }` (0.83.0): for a Ghost site's Admin API key (`id:secret`), main signs a short-lived token (valid five minutes, fresh for every request and redirect) and sends `Ghost ` plus that token, so the key itself is never sent. A stored value that is not a Ghost Admin key rejects `secrets/invalid` and nothing is sent. `token` is refused with `basic` or `oauth`, and any other token name is `net/invalid`. Pair it with a `writerHost` secret and send to `https://${await api.secrets.host('ghost-key')}/ghost/api/admin/posts/`.

**Signing in to a service through the browser (0.78.0).** For a service that uses OAuth 2 (Google Docs, for one), declare it and let main do the sign-in; no token ever reaches your code:

```json
"oauth": [
  {
    "name": "google",
    "label": "Google",
    "authorizeUrl": "https://accounts.google.com/o/oauth2/v2/auth",
    "tokenUrl": "https://oauth2.googleapis.com/token",
    "revokeUrl": "https://oauth2.googleapis.com/revoke",
    "scopes": ["https://www.googleapis.com/auth/drive.file"],
    "hosts": ["www.googleapis.com"]
  }
]
```

- `contributes.oauth` is one to three services: `name` (the secret name rule), `label`, `authorizeUrl`, `tokenUrl`, and an optional `revokeUrl` (all https), one to ten `scopes`, one to ten exact `hosts` (the only places the access token may go), and an optional `setupHelp`.
- The writer uses their own OAuth client (a "Desktop app" client). `await api.oauth.signIn('google')` asks for the client ID and secret once, in a prompt the app draws, then opens the system browser (never an in-app window, which Google refuses). Main listens for the redirect on `127.0.0.1`, checks `state` and PKCE, and keeps the tokens sealed in the keychain. It resolves true when signed in, false when the writer cancels or five minutes pass. `api.oauth.signIn(name, { newClient: true })` asks for a new client.
- `await api.oauth.status('google')` is `'needs-client'`, `'signed-out'`, or `'signed-in'`; `await api.oauth.signOut('google')` deletes the tokens (and revokes them at `revokeUrl`) and keeps the client.
- Use it with `api.net.fetch({ url, secretHeaders: { Authorization: { oauth: 'google' } } })`. Main sends `Bearer <access token>`, refreshing it first when it is about to expire and once more on a 401, and only to the declared `hosts` (redirects too). A service the writer is not signed in to rejects `oauth/signed-out` and nothing is sent. `oauth` can't be combined with `secret`, `prefix`, or `basic`.

## A website in its own window, and tables as pictures (API 0.82.0)

A plugin that needs the writer to work inside a website (a blog platform with no API that takes drafts) can declare the site and open it in a window of its own. The writer signs in once by hand, and the login stays across restarts.

```json
"webSites": [
  { "id": "medium", "name": "Medium", "domains": ["medium.com"], "start": "https://medium.com/" }
]
```

- `contributes.webSites` is one to five sites: a lowercase-hyphen `id`, a `name`, one to ten plain host names in `domains` (each includes its subdomains), and an https `start` address on one of them. The writer sees the list when installing the plugin.
- `contributes.projectSummaries` (API 0.91.0) is up to eight `{ id, projectType }` entries: `id` is `<pluginId>:<name>` and `projectType` a project type id or a list of one to eight. A project whose type is one of them, or extends one, gets the summary; attach the handler with `api.projects.registerSummary` (see [Projects and summaries](project-summaries.md)).
- `await api.web.open('medium', 'https://medium.com/new-story')` opens the window, or brings it forward; without an address it stays where it is. The address must be https on a declared domain, or it rejects `web/undeclared-domain`; a site the manifest does not declare rejects `web/undeclared-site`.
- The site runs with no Node, no preload, and no way to reach Veneer, in a store of its own for that plugin and site. Links to other domains open in the system browser. Downloads and permission requests are refused. Veneer draws a slim bar above the site with the site's name, Back, Reload, and a box to paste a sign-in link (emailed links are how most sites sign in; Google refuses sign-in inside an app window). Settings > Plugins > Web sign-ins lists each saved login with a Sign out.
- The plugin never sees a cookie or the page. It cannot fill in or press anything in the site; put the text on the clipboard with `api.clipboard.write` and tell the writer to paste.
- `await api.render.tableToPng(markdownTable)` draws one markdown table as a sharp PNG (scale 2 by default) and resolves `{ png, width, height, alt }`, where `alt` is the table as plain text. Save the bytes with `api.vault.saveImage(png, name)` so the image goes where the project's images go. It rejects `render/bad-table` for text that is not one table.

## Naming and limits

IDs are lowercase with hyphens. Event names are `domain:past-verb`. Keep titles short. A manifest that fails validation stops an install with a sentence naming the problem, so fix it there rather than at runtime.

## AI features: the writer's switch

Writers can turn AI features off (Settings > Writing > AI features, or View > AI Features), and a writer who answers "no" at first launch keeps them off. While they are off, the kernel hides every contribution that uses AI. Hidden means gone, not greyed out, from the palette, menus, Settings, the selection box, panels, the top bar, and the keybindings page, and nothing about it says AI is off except the switch itself.

Say which of your contributions use a model, in the manifest, so the kernel can filter them one by one and the rest of your plugin keeps working:

- `"usesAI": true` on a command, setting, surface, top-bar button, or palette provider. A tool that sets `needsProvider` is already marked; a key suggestion follows its command.
- `"menu": "export"` on a command (API 0.90.0): the command is also listed in File > Export, so a writer finds every export in one place. It shows there only while its plugin is on, and dimmed when its `extensions` do not match the open file.
- `"projectType": "jekyll/blog"` on a command (API 0.93.0; a list of up to 8 IDs also works): the command is listed (palette and File > Export) only while the open project's type, or a type it extends, is one of them. Use it when one plugin works in two kinds of project and each kind wants its own wording. A command without it shows wherever the plugin is on.
- `"agent": false`, `"effect"`, and `"args"` on a command (API 0.100.0): what the command says about itself, so the chat can run it. `agent: false` keeps it from the chat entirely. `effect` is `show` (only opens or shows something; the chat runs it at once), `write` (writes files), `settings` (changes a setting), `online` (sends text to a service), or `spend` (costs money), one name or a list; anything but `show` makes the chat show the writer a card first, and a command with no `effect` counts as `write`. `args` names the input it takes, up to 8 values as `{ "type": "string" | "number" | "boolean", "description"?, "required"?, "enum"? }`; a command that needs input and has no `args` is open to the chat only if it asks the writer itself.
- `"projectMenu"` on a command (API 0.111.0): the command's place in the menu of a kind of project, and maybe a button on that project's panel. Unlike `projectType` it hides nothing, so a general command (a link checker, say) stays available everywhere and is also listed in a blog's menu. The types can be any plugin's; one that no plugin offers is ignored. One place, or a list of up to 8 when two kinds of project want it in different groups.

```json
{
  "id": "my-plugin:check",
  "title": "Check My Notes",
  "projectMenu": { "projectType": ["jekyll/blog", "ghost/blog"], "group": "links", "order": 330, "panel": true }
}
```

`group` is a lowercase-hyphen name that is never shown: entries of one group sit together, and a line divides groups. `order` (0 to 9999, 9000 when left out) sorts the menu, lowest first, and a group stands where its lowest entry does. Veneer's own blog groups start at 100 (writing), 200 (cross-posting), 300 (links), 400 (ideas), 500 (editing), 600 (images), and 700 (watched pages). `panel: true` asks for a button: a panel holds four at most, so when the menu has more entries than the buttons it shows the first three by order and a More button with the rest. A command of a plugin that is off, or one that uses AI while AI features are off, takes no place. A project type names its menu with `menuName` (see [project types](project-types.md)).
- `"projectType"` on a setting (API 0.102.0): a project type ID like `my-plugin/board`, or a list of 1 to 8. At the Project level of Settings the setting shows only while the open project is of one of those types or a type that extends it, and a page left with no setting is hidden (search follows). The User level still lists it, so a default can be set before such a project is opened. Without it the setting shows in every project. The same field as on a command or a tool.
- `"ai"` on the plugin: `"none"` (nothing uses AI), `"optional"` (some contributions do; they are hidden while AI is off), or `"required"` (the plugin is useless without AI; it does not load while AI is off and none of it shows). When you leave `ai` out it is derived: `optional` if anything uses AI or a tool needs a provider, otherwise `none`. `"ai": "none"` beside an AI contribution is rejected.

### Checklist: making a command safe for the chat

The chat runs your command through the same path as the palette, so it is only as safe as the command is. Before you leave a command open to it:

- **Where does its state live?** In the document, a file, or a setting that the writer can see. Not in a panel's memory that only a click fills.
- **How does the agent find it?** The `title` and `description` are what the model reads. Say what it does and what it needs in plain words.
- **Is the validation shared?** Check inputs in the handler, not only in the dialog the palette opens, so a run with `args` gets the same refusals as a writer.
- **What happens on failure?** Reject with a `VeneerError` and a message the writer can read; the card shows it.
- **Can the result be checked?** Write through `api.vault` so it lands in one undo step; output you create outside it (an export file) cannot be undone from the card.

Then mark it: `effect` says what it does, `args` names any input, and `agent: false` keeps a command that hands out secrets, runs code, or needs the writer's hands (a picker, a sign-in) away from the chat.

A hidden command rejects with `ai/off` if code runs it anyway, and `api.providers` rejects with `ai/off` too. Use `api.ai.enabled()` and `api.ai.onChanged(fn)` to leave AI rows out of data you hand the kernel, such as a surface's items.

**Declare AI you reach yourself.** The kernel cannot see a model call made through `api.net.fetch` to a model host. If your plugin does that, mark the contributions that cause it with `usesAI` (or set `"ai": "required"`). The marketplace review checks this.

**Build AI as an optional layer.** A plugin whose non-AI half is useful on its own works for writers who chose no AI, and costs the rest of your users nothing.

**What the switch promises.** That no AI feature is reachable while it is off, not that no AI code is in the app.

**How the marketplace will use `ai`** (not built yet). The plugin list shows an "AI" badge on `optional` and `required` plugins. For a writer with AI off, `required` plugins are not listed and `optional` ones install with their AI parts hidden. Review checks that a plugin which reaches a model host through `api.net.fetch` declares it. The Plugins page in Settings already shows the badge, and "Needs AI features, which are off." for a `required` plugin that is waiting.

## Row actions a row does not offer (API 0.63.0)

A surface's row actions are declared once in the manifest, and they apply to a kind of row (`file`, `folder`, `image`, or `root`). When an action is right for most folders but not this one, the view says so instead of the manifest: `ViewItem.hideActions` lists the IDs of the actions not offered on that row right now, and `ItemsView.rootHideActions` does the same for the root (the empty space of the panel). The kernel leaves those actions out of the right-click menu, and a hidden action can't be started from its key either. An ID that names no action is ignored. Set the next view and the actions come back.

```ts
api.surfaces.setView('my-plugin:tree', {
  kind: 'tree',
  items: [{ id: 'drafts', label: 'drafts', kind: 'folder', hideActions: ['my-plugin:sort'] }],
  rootHideActions: ['my-plugin:sort']
})
```

`VaultQueryEntry.modified` is the file's last-modified time in milliseconds since the epoch, so a plugin that lists documents can show a date without reading each file.

### A folder of your own under `.veneer/`

`api.projectData` keeps a few flat keys. When a plugin needs a file per document, name a folder in the manifest (API 0.103.0): `"projectFolder": "notes"` opens `api.projectFolder`, JSON files under `.veneer/notes/` at relative paths that may hold `/`, so the notes of `chapters/one.md` can live at `chapters/one.md.json`. It has `read`, `write`, `delete`, `move` (a file, or a whole subfolder), and `list(prefix)`. Writes are atomic and kept with the project, so they sync and go into history. A path ends in `.json` (any value, kept as JSON) or, from API 0.107.0, `.md` (a string, kept as the markdown text it is, with its line endings and last line as given; `read` resolves the text, `write` rejects anything but a string with `projectFolder/bad-path`); `list` includes both, and a path cannot leave the folder; a file is at most 1 MB and the folder 20 MB. These are not documents: keep text the writer reads in the document, and put the data that points at it here. Use `api.vault.onRename` to move your files when a document moves.

```ts
await api.projectFolder.write('chapters/one.md.json', { notes: [{ id: 'a1', text: 'check this' }] })
api.vault.onRename(async ({ from, to, kind }) => {
  await api.projectFolder.move(kind === 'file' ? `${from}.json` : from, kind === 'file' ? `${to}.json` : to)
})
```
