/**
 * `@veneer/api/testing`: a fake host for plugin unit tests (AD-3). It loads an entry against
 * its manifest with the same manifest-authority rule as the kernel (handlers only for declared
 * IDs) and counts live disposables, so a test can check that `unload()` cleans up.
 *
 * The editor facade works against an in-memory text (`options.text`; null means no document)
 * and records each `edit` with its `plugin:<id>` source. `vault.process` works against the
 * `files` map the test seeds; the path in `options.openPath` (or `switchProject`'s) stands for
 * the open document and goes through the in-memory text instead, as the kernel routes it (AD-8).
 *
 * `api.editor.registerMode` is checked against `contributes.editingModes` like the kernel
 * checks it (FR-12, AD-5); live registrations are in `modes`, by mode ID.
 *
 * `api.settings` reads the manifest's `contributes.settings` (FR-44): a declared ID returns the
 * value `setSetting` gave it, else its default; any other ID rejects like the kernel's.
 *
 * `api.surfaces` is checked against `contributes.surfaces` (FR-7, AD-5): the last view each
 * surface was given is in `views`, and `openItem` stands in for the writer opening a row.
 *
 * `switchProject` stands in for a project switch (FR-2, AD-14): the closed files become the new
 * project's, keyed by paths relative to its root, and `project:switched` is emitted once.
 *
 * `vault.list` lists the `files` map plus the open document, with every folder on their paths
 * (a loose project lists only the open document). `workspace.open` checks the path like main
 * (inside the project, markdown, existing), records it in `opens`, makes it the open document,
 * and emits `document:opened`; `openFolderAsProject` turns a loose project into a project named
 * after the document's folder and emits `project:switched`. `api.palette` is checked against
 * `contributes.paletteProviders`: items are in `paletteItems`, and `runPaletteItem` stands in
 * for the writer picking one. `pressAction` and `refreshSurface` stand in for the writer pressing
 * a view's action button and the kernel asking for a fresh view.
 *
 * Story 2.8: `vault.create`, `createFolder`, `rename`, and `trash` work on the `files` map (an
 * image is any entry with an image extension; `folders` holds folders made empty), check like
 * main (a project only, nothing replaced: `vault/exists`), record what they did in `created`,
 * `renames`, and `trashed`, and emit `vault:created`, `vault:renamed`, `vault:trashed`. The fake
 * moves files but does not rewrite links: that is the kernel's (`src/common/links.ts`); rename
 * participants (`vault.onRename`) run after the move. `rowAction` stands in for the writer
 * finishing a row action, and `begunRowActions` records `surfaces.beginRowAction` calls.
 *
 * Story 2.10: `vault.search` runs `findInText` over the open document's text and the `files`
 * map (markdown only, path order; a loose project searches only the open document) and records
 * each query in `searches`; `holdSearches` holds them so a test can supersede one. A
 * `workspace.open` with `select` records it in `selections`. `input` stands in for the writer
 * typing in a view's input field (`surfaces.onInput`), and `shown` records `surfaces.show`.
 *
 * Story 2.11: `editor.onChanged` listeners fire on every `editor.edit`, on `changeText` (the
 * writer typing, or another document or none showing), and when `workspace.open` or
 * `switchProject` changes the open document. `editor.getSelection` returns what `setSelection`
 * set (clamped to the text; the caret at 0 by default, and again after `workspace.open` shows another
 * document), and `setSelection`, or `workspace.open` with `select` (origin `find`), fires
 * `editor.onSelectionChanged` listeners while a document is open.
 */
import { API_VERSION, PROJECTS_ERROR, PROJECT_READER_MAX_BYTES, MAX_PROJECT_SEARCH_IDS, MAX_PROJECT_SEARCH_MATCHES, PROJECT_READER_MAX_FILES, cleanProjectSummary, PROMPT_CONTEXT_TIMEOUT_MS, MAX_REWRITE_MARK_NOTE, CONTEXT_PROVIDER_TIMEOUT_MS, CHAT_ERROR, formatDatePattern, EDITOR_ERROR, HISTORY_ERROR, MAX_PROJECT_DATA_KEY_BYTES, MAX_PROJECT_DATA_PLUGIN_BYTES, PROJECT_DATA_ERROR, MAX_ATTACHMENT_BYTES, MAX_HISTORY_LOG, MAX_NET_ACCESS_URLS, MAX_NET_BYTES, MAX_PDF_BYTES, MAX_TABLE_CHARS, RENDER_ERROR, WEB_ERROR, MAX_NOTICE_ACTION_LABEL, MAX_NOTICE_MESSAGE, NOTICE_LIMIT_PER_MINUTE, PLUGIN_ERROR, STORAGE_ERROR, VAULT_ERROR, WORKSPACE_ERROR, checkKeyEdit, checkCompletionList, checkMarks, checkTextStyles, checkLineNotes, cleanStatus, MAX_QUERY_KEYS, MAX_QUERY_RESULTS, MAX_QUERY_TEXT, MAX_SEARCH_MATCHES, MAX_SEARCH_QUERY, splitFrontmatter, joinDocuments, markdownToDocx, changedSpan, findInText, MAX_MODEL_TOOL_RESULT, MAX_SOURCE_HITS, SOURCES_ERROR, cleanPaletteItems, checkTextChanges, cleanSurfaceView, cleanSurfaceHeader, cleanWidgetRows, WIDGET_ERROR, isRelativeSource, isRemoteSource, isToolResult, isVeneerError, veneerError, cleanFieldSuggestions, parseYaml, stringifyYaml, renderMarkdownHtml, CLIPBOARD_ERROR, MAX_CLIPBOARD_BYTES, PROJECT_FOLDER_ERROR, MAX_PROJECT_FOLDER_FILE_BYTES, MAX_PROJECT_FOLDER_TOTAL_BYTES, MAX_REPORT_BYTES, REPORTS_ERROR, VOICE_EDITS_ERROR, MAX_VOICE_EDITS_LIST } from './index.js';
/** A project-data key as the real `api.projectData` checks it. */
function projectDataKey(key) {
    if (typeof key !== 'string' || !/^[a-z0-9][a-z0-9._-]{0,63}$/.test(key) || key.includes('..')) {
        throw veneerError(PROJECT_DATA_ERROR.badKey, 'That project data key is not valid.');
    }
    return key;
}
/** A secret's name as the real `api.secrets` checks it. */
function secretName(name) {
    if (typeof name !== 'string' || !/^[a-z0-9][a-z0-9._-]{0,63}$/.test(name)) {
        throw veneerError(STORAGE_ERROR.badSecret, 'That secret name is not valid.');
    }
    return name;
}
const FAKE_MARKDOWN = /\.(md|markdown)$/i;
/** A simple scalar from the fake's tiny YAML subset: quoted or bare text, numbers, booleans. */
function fakeScalar(raw) {
    const t = raw.trim().replace(/^(['"])(.*)\1$/, '$2');
    if (/^(['"])/.test(raw.trim()))
        return t;
    if (t === 'true')
        return true;
    if (t === 'false')
        return false;
    return t !== '' && Number.isFinite(Number(t)) ? Number(t) : t;
}
/**
 * The fake's index entry for one file (Story 9.27): frontmatter through `splitFrontmatter`, read
 * as `key: value`, `key: [a, b]`, and `key:` followed by `- item` lines (nothing deeper); tags
 * from frontmatter `tags` and inline `#tags`; links from `](relative.md)`. The real index uses a
 * full YAML parser and link resolver; a test relies on this only for the simple shapes.
 */
function fakeIndexEntry(path, text) {
    const body = text.replace(/\r\n?/g, '\n');
    const split = splitFrontmatter(body);
    const frontmatter = {};
    let listKey = null;
    for (const line of split.yaml.split('\n')) {
        const item = /^\s+-\s+(.*)$/.exec(line);
        if (item !== null && listKey !== null) {
            ;
            frontmatter[listKey].push(fakeScalar(item[1]));
            continue;
        }
        const pair = /^([^\s:#][^:]*):\s*(.*)$/.exec(line);
        if (pair === null)
            continue;
        const value = pair[2].trim();
        if (value === '') {
            listKey = pair[1];
            frontmatter[listKey] = [];
        }
        else {
            listKey = null;
            frontmatter[pair[1]] = value.startsWith('[')
                ? value
                    .slice(1, value.lastIndexOf(']'))
                    .split(',')
                    .filter((v) => v.trim() !== '')
                    .map(fakeScalar)
                : fakeScalar(value);
        }
    }
    const tags = new Set();
    const listed = frontmatter.tags;
    for (const tag of Array.isArray(listed)
        ? listed
        : typeof listed === 'string'
            ? listed.split(/[,\s]+/)
            : []) {
        const clean = String(tag).trim().replace(/^#/, '');
        if (clean !== '')
            tags.add(clean);
    }
    for (const m of split.body.matchAll(/(^|[\s,;])#([\p{L}\p{N}_/-]*[\p{L}_/-][\p{L}\p{N}_/-]*)/gu)) {
        tags.add(m[2]);
    }
    const links = new Set();
    const folder = path.includes('/') ? path.slice(0, path.lastIndexOf('/')).split('/') : [];
    for (const m of body.matchAll(/\]\(([^)\s]+)\)/g)) {
        const dest = m[1].split(/[?#]/)[0];
        if (dest === '' || /^([a-z][a-z0-9+.-]*:|\/)/i.test(dest))
            continue;
        const parts = [...folder];
        let decoded = dest;
        try {
            decoded = decodeURI(dest);
        }
        catch {
            // A malformed escape keeps the raw destination.
        }
        for (const seg of decoded.split('/')) {
            if (seg === '..')
                parts.pop();
            else if (seg !== '.' && seg !== '')
                parts.push(seg);
        }
        links.add(parts.join('/'));
    }
    return { path, frontmatter, tags: [...tags], links: [...links] };
}
/** Folder by folder, names by code unit, like the index (`a/y.md` before `a.md`). */
function fakeByFolder(a, b) {
    const x = a.split('/');
    const y = b.split('/');
    for (let i = 0; i < Math.min(x.length, y.length); i++) {
        if (x[i] !== y[i])
            return x[i] < y[i] ? -1 : 1;
    }
    return x.length - y.length;
}
/** A query the fake accepts: a plain object of the known keys and value types, or null. */
function fakeQueryCheck(query) {
    if (typeof query !== 'object' || query === null || Array.isArray(query))
        return null;
    const q = query;
    const known = ['frontmatter', 'tag', 'linksTo', 'linkedFrom', 'limit'];
    if (Object.keys(q).some((k) => !known.includes(k)))
        return null;
    const fm = q.frontmatter;
    if (fm !== undefined) {
        if (typeof fm !== 'object' || fm === null || Array.isArray(fm))
            return null;
        const pairs = Object.entries(fm);
        if (pairs.length > MAX_QUERY_KEYS)
            return null;
        for (const [k, v] of pairs) {
            if (k.length > MAX_QUERY_TEXT || k === '__proto__')
                return null;
            if (typeof v === 'string'
                ? v.length > MAX_QUERY_TEXT
                : typeof v === 'number'
                    ? !Number.isFinite(v)
                    : typeof v !== 'boolean') {
                return null;
            }
        }
    }
    for (const key of ['tag', 'linksTo', 'linkedFrom']) {
        const v = q[key];
        if (v !== undefined && (typeof v !== 'string' || v === '' || v.length > MAX_QUERY_TEXT))
            return null;
    }
    const limit = q.limit;
    if (limit !== undefined && (typeof limit !== 'number' || !Number.isInteger(limit) || limit < 1)) {
        return null;
    }
    return query;
}
/** The fake's `vault.query` over its entries: the same rules as the real index. */
function fakeQuery(entries, query) {
    const limit = Math.max(0, Math.min(query.limit ?? 200, MAX_QUERY_RESULTS));
    const from = query.linkedFrom === undefined
        ? null
        : (entries.find((e) => e.path === query.linkedFrom)?.links ?? []);
    const results = [];
    let truncated = false;
    for (const entry of [...entries].sort((a, b) => fakeByFolder(a.path, b.path))) {
        const fm = query.frontmatter ?? {};
        const ok = Object.entries(fm).every(([key, want]) => {
            if (!Object.hasOwn(entry.frontmatter, key))
                return false;
            const have = entry.frontmatter[key];
            return Array.isArray(have) ? have.some((v) => v === want) : have === want;
        }) &&
            (query.tag === undefined ||
                entry.tags.some((t) => t.toLowerCase() === query.tag?.replace(/^#/, '').toLowerCase())) &&
            (query.linksTo === undefined || entry.links.includes(query.linksTo)) &&
            (from === null || from.includes(entry.path));
        if (!ok)
            continue;
        if (results.length >= limit) {
            truncated = true;
            break;
        }
        results.push(entry);
    }
    return { results, truncated };
}
const FAKE_IMAGE = /\.(png|jpe?g|gif|webp|svg|docx)$/i;
function applyChanges(text, changes) {
    let out = text;
    for (const change of [...changes].reverse()) {
        out = out.slice(0, change.from) + change.text + out.slice(change.to);
    }
    return out;
}
/**
 * A fake host for unit-testing a plugin without the app: it loads the plugin's entry against in-memory text, files, settings, and a stubbed provider, and records what the plugin did.
 *
 * @example
 * ```ts
 * const fake = createFakeHost(manifest, {
 *   onload: (api) => {
 *     api.commands.handle('my-plugin:hi', () => 'hi')
 *   }
 * })
 * await fake.load()
 * expect(await fake.run('my-plugin:hi')).toBe('hi')
 * ```
 */
export function createFakeHost(manifest, entry, options = {}) {
    const declared = new Set((manifest.contributes.commands ?? []).map((c) => c.id));
    const declaredModes = new Set((manifest.contributes.editingModes ?? []).map((m) => m.id));
    const modes = new Map();
    const declaredRenderers = new Set((manifest.contributes.blockRenderers ?? []).map((r) => r.id));
    const blockRenderers = new Map();
    const declaredSyntax = new Set((manifest.contributes.syntax ?? []).map((r) => r.id));
    const syntaxRenderers = new Map();
    const syntaxClicks = new Map();
    const marks = new Map();
    const textStyles = new Map();
    const lineNotes = new Map();
    let statusText = '';
    const keyHandlers = new Set();
    const completeHandlers = new Set();
    const markHandlers = new Map();
    const handlers = new Map();
    const listeners = new Map();
    const live = new Set();
    let hostFactory = null;
    let text = options.text ?? null;
    const edits = [];
    const files = new Map(Object.entries(options.files ?? {}));
    let openPath = options.openPath;
    const source = `plugin:${manifest.id}`;
    let remoteAllowed = options.remoteAllowed ?? false;
    const images = [];
    const attachments = [];
    let imageFailure = options.imageFailure ?? null;
    let imageGate = null;
    const resourceListeners = new Set();
    const declaredSettings = new Map((manifest.contributes.settings ?? []).map((d) => [d.id, d]));
    const settingValues = new Map(Object.entries(options.settings ?? {}));
    const settingListeners = new Set();
    const declaredSurfaces = new Set((manifest.contributes.surfaces ?? []).map((d) => d.id));
    const views = new Map();
    const headers = new Map();
    const openHandlers = new Map();
    const actionHandlers = new Map();
    const widgetViews = new Map();
    const widgetNotices = [];
    const widgetRefreshHandlers = new Map();
    const widgetActionHandlers = new Map();
    const declaredWidgets = new Set((manifest.contributes.widgets ?? []).map((w) => w.id));
    const declaredSummaries = new Set((manifest.contributes.projectSummaries ?? []).map((x) => x.id));
    const summaryHandlers = new Map();
    const projectSources = (options.projects ?? []).map((project, i) => ({ id: `p${i + 1}`, project: { ...project } }));
    let nextProject = projectSources.length + 1;
    const picks = [...(options.projectPicks ?? [])];
    const recents = (options.recentProjects ?? []).map((project, i) => ({
        id: `r${i + 1}`,
        project
    }));
    const projectListeners = new Set();
    const openedProjectFiles = [];
    /** The list names the writer's projects, so the manifest says `needs: ["projects"]`, as the kernel checks. */
    const needsProjects = () => {
        if (manifest.needs?.includes('projects') !== true) {
            throw veneerError(PROJECTS_ERROR.undeclared, 'api.projects needs the manifest to say needs: ["projects"]', manifest.id);
        }
    };
    const projectEntry = (item) => ({
        id: item.id,
        name: item.project.name,
        folderName: item.project.folderName ?? item.project.name,
        type: item.project.type ?? null,
        typeTitle: item.project.type ?? null,
        group: item.project.group ?? null,
        color: item.project.color ?? null,
        missing: item.project.missing === true,
        isCurrent: item.project.current === true
    });
    const projectsChanged = () => {
        for (const listener of [...projectListeners])
            listener();
    };
    const fakeReader = (project) => {
        let reads = 0;
        const files = project.files ?? {};
        const check = (path) => {
            const text = typeof path === 'string' ? path.replace(/\\/g, '/') : '';
            const parts = text.split('/').filter((p) => p !== '' && p !== '.');
            if (text === '' ||
                text.startsWith('/') ||
                /^[a-zA-Z]:/.test(text) ||
                parts.some((p) => p === '..' || p.startsWith('.'))) {
                throw veneerError(PROJECTS_ERROR.outside, 'That path is not inside the project.', manifest.id);
            }
            return parts.join('/');
        };
        return {
            async list() {
                return Object.keys(files)
                    .sort()
                    .map((path) => ({ path, size: files[path]?.length ?? 0, modified: 0 }));
            },
            async read(path) {
                const clean = check(path);
                const text = files[clean];
                if (text === undefined) {
                    throw veneerError(PROJECTS_ERROR.unreadable, 'That file is not in the project.', manifest.id);
                }
                if (reads >= PROJECT_READER_MAX_FILES) {
                    throw veneerError(PROJECTS_ERROR.tooMany, 'Too many files read.', manifest.id);
                }
                reads++;
                if (text.length > PROJECT_READER_MAX_BYTES) {
                    throw veneerError(PROJECTS_ERROR.unreadable, 'That file is too large to read.', manifest.id);
                }
                return text.replace(/\r\n?/g, '\n');
            },
            async query(query) {
                const clean = fakeQueryCheck(query);
                if (clean === null || clean.linksTo !== undefined || clean.linkedFrom !== undefined) {
                    throw veneerError(PROJECTS_ERROR.outside, 'That query is not valid', manifest.id);
                }
                return fakeQuery(Object.entries(files)
                    .filter(([path]) => FAKE_MARKDOWN.test(path))
                    .map(([path, content]) => fakeIndexEntry(path, content)), clean);
            }
        };
    };
    const checkWidget = (id) => {
        if (!declaredWidgets.has(id)) {
            throw veneerError(WIDGET_ERROR.undeclared, `${id} is not a widget this plugin declares`, manifest.id);
        }
    };
    const refreshHandlers = new Map();
    const declaredTools = new Set((manifest.contributes.tools ?? []).map((t) => t.id));
    const needsModel = (manifest.contributes.tools ?? []).some((t) => t.needsProvider === true || t.canAskModel === true);
    const modelRequests = [];
    const imageRequests = [];
    const chatOpened = [];
    const chatEndHandlers = new Set();
    const speechHeard = [...(options.speech?.heard ?? [])];
    let speechListens = 0;
    const speechReads = [];
    const speechReadControls = [];
    const pronunciations = new Map(Object.entries(options.speech?.pronunciations ?? {}));
    const said = [];
    let readStatus = { state: 'idle', speed: 1 };
    let readTurn = 0;
    const readListeners = new Set();
    const setRead = (next) => {
        if (next.state === readStatus.state && next.speed === readStatus.speed)
            return;
        readStatus = next;
        for (const listener of [...readListeners])
            listener({ ...next });
        for (const watcher of [...readEndWatchers])
            watcher();
    };
    const readEndWatchers = new Set();
    const speechCanListen = () => manifest.speech !== undefined && (manifest.speech.listens ?? manifest.speech.reads !== true);
    const speechCanRead = () => manifest.speech?.reads === true;
    const fieldSuggestions = new Map();
    const suggestionHandlers = new Set();
    const programRuns = [];
    const programResults = [...(options.programs?.results ?? [])];
    let sourcePicks = 0;
    const openedExternal = [];
    const openedWeb = [];
    const renderedTables = [];
    const grantedSources = [];
    const projectFolders = (options.projectSourceFolders ?? []).map((f, i) => ({
        id: `psrc-${i + 1}`,
        name: f.name,
        markers: f.markers ?? [],
        scope: 'project',
        allowed: f.allowed !== false,
        files: f.files
    }));
    let allowAsks = 0;
    const sourceGate = () => {
        if (manifest.needs?.includes('sourceFolders') !== true) {
            throw veneerError(SOURCES_ERROR.undeclared, 'api.sources needs the manifest to say needs: ["sourceFolders"]', manifest.id);
        }
    };
    const sourcePath = (raw) => {
        const parts = String(raw)
            .replace(/\\/g, '/')
            .split('/')
            .filter((p) => p !== '' && p !== '.');
        if (String(raw).startsWith('/') || parts.includes('..')) {
            throw veneerError(SOURCES_ERROR.outOfScope, 'That path is not inside the folder.', manifest.id);
        }
        return parts.join('/');
    };
    const sourceFiles = (id) => {
        sourceGate();
        const listed = projectFolders.find((f) => f.id === id);
        if (listed !== undefined) {
            if (!listed.allowed) {
                throw veneerError(SOURCES_ERROR.notAllowed, `${listed.name} is not allowed on this Mac yet.`, manifest.id);
            }
            return listed.files;
        }
        const at = grantedSources.findIndex((f) => f.id === id);
        const folder = at === -1 ? undefined : (options.sourceFolders ?? [])[Number(id.slice(4)) - 1];
        if (folder === undefined) {
            throw veneerError(SOURCES_ERROR.unknownFolder, 'That folder is not granted.', manifest.id);
        }
        return folder.files;
    };
    const sourceTimes = (id) => {
        sourceFiles(id);
        if (id.startsWith('psrc-'))
            return {};
        return (options.sourceFolders ?? [])[Number(id.slice(4)) - 1]?.modified ?? {};
    };
    let imageCalls = 0;
    let modelCalls = 0;
    const netRequests = [];
    const secrets = new Map();
    /** The site each `writerHost` secret is bound to (0.77.0). */
    const secretSiteHosts = new Map();
    /** The manifest's `contributes.secrets` entry for `name`, if the secret is sealed (Story 44.1). */
    const sealedSecret = (name) => manifest.contributes.secrets?.find((entry) => entry.name === name);
    /** `api.oauth` state per declared service (0.78.0): no client, a client only, or signed in. */
    const oauthState = new Map((manifest.contributes.oauth ?? []).map((svc) => [
        svc.name,
        options.oauthSignedIn?.includes(svc.name) === true ? 'signed-in' : 'needs-client'
    ]));
    const oauthService = (name) => {
        const found = manifest.contributes.oauth?.find((svc) => svc.name === name);
        if (found === undefined) {
            throw veneerError(STORAGE_ERROR.oauthUnknown, 'That service is not in the plugin manifest.', manifest.id);
        }
        return found;
    };
    /** The same refusals main makes for `secretHeaders`; nothing is sent when one applies. */
    const checkSealed = (request) => {
        const entries = Object.entries(request.secretHeaders ?? {});
        if (entries.length === 0)
            return;
        let url;
        try {
            url = new URL(request.url);
        }
        catch {
            throw veneerError('net/invalid', 'That is not a web address.', manifest.id);
        }
        const given = new Set(Object.keys(request.headers ?? {}).map((h) => h.toLowerCase()));
        for (const [header, use] of entries) {
            if (use.oauth !== undefined) {
                if (use.secret !== undefined ||
                    use.prefix !== undefined ||
                    use.basic !== undefined ||
                    use.token !== undefined) {
                    throw veneerError('net/invalid', 'A sealed header is not valid.', manifest.id);
                }
                if (given.has(header.toLowerCase())) {
                    throw veneerError('net/invalid', 'A header is set twice.', manifest.id);
                }
                const svc = manifest.contributes.oauth?.find((entry) => entry.name === use.oauth);
                if (svc === undefined ||
                    url.protocol !== 'https:' ||
                    !svc.hosts.some((h) => h.toLowerCase() === url.hostname.toLowerCase())) {
                    throw veneerError(STORAGE_ERROR.secretHost, 'That key may not be sent to that address.', manifest.id);
                }
                if (oauthState.get(svc.name) !== 'signed-in') {
                    throw veneerError('oauth/signed-out', 'Sign in to that service again.', manifest.id);
                }
                continue;
            }
            const sealed = sealedSecret(use.secret);
            if (given.has(header.toLowerCase())) {
                throw veneerError('net/invalid', 'A header is set twice.', manifest.id);
            }
            if (use.basic === true && use.prefix !== undefined) {
                throw veneerError('net/invalid', 'A sealed header is not valid.', manifest.id);
            }
            // `token` (0.83.0): one named recipe now, never with `basic`.
            if (use.token !== undefined && (use.token !== 'ghost-admin' || use.basic !== undefined)) {
                throw veneerError('net/invalid', 'A sealed header is not valid.', manifest.id);
            }
            const hosts = sealed?.writerHost === true
                ? [secretSiteHosts.get(use.secret) ?? '']
                : (sealed?.hosts ?? []);
            const hostOk = hosts.some((h) => h.toLowerCase() === url.hostname.toLowerCase());
            if (sealed === undefined || url.protocol !== 'https:' || hostOk !== true) {
                throw veneerError(STORAGE_ERROR.secretHost, 'That key may not be sent to that address.', manifest.id);
            }
            if (!secrets.has(use.secret)) {
                throw veneerError(STORAGE_ERROR.missing, 'That key has no value yet.', manifest.id);
            }
        }
    };
    const projectData = new Map();
    const projectFolder = new Map();
    const reports = new Map();
    const voiceEdits = new Map();
    const snapshots = new Map();
    const snapshotPath = (path) => {
        if (typeof path !== 'string' ||
            path === '' ||
            path.startsWith('/') ||
            path.split('/').includes('..')) {
            throw veneerError(VAULT_ERROR.outOfScope, 'That file is outside the project', manifest.id);
        }
        return path;
    };
    /** Kept edits need a declared need and a project, as the real ones do. */
    const voiceEditsReady = (voiceId, since) => {
        if (manifest.needs?.includes('voiceEdits') !== true) {
            throw veneerError(VOICE_EDITS_ERROR.undeclared, 'api.voiceEdits needs the manifest to say needs: ["voiceEdits"]', manifest.id);
        }
        if (typeof voiceId !== 'string' || voiceId === '' || voiceId.length > 1024) {
            throw veneerError(VOICE_EDITS_ERROR.invalid, 'That voice id is not valid.', manifest.id);
        }
        if (since !== undefined && (typeof since !== 'number' || !Number.isFinite(since))) {
            throw veneerError(VOICE_EDITS_ERROR.invalid, 'since must be a time in milliseconds.', manifest.id);
        }
        return voiceId;
    };
    const reportListeners = new Set();
    let reportCount = 0;
    /** Saved reports need a declared need and a project, as the real ones do. */
    const reportsReady = () => {
        if (manifest.needs?.includes('reports') !== true) {
            throw veneerError(REPORTS_ERROR.undeclared, 'api.reports needs the manifest to say needs: ["reports"]', manifest.id);
        }
        if (project?.kind === 'loose') {
            throw veneerError(REPORTS_ERROR.noProject, 'Saved reports need a project folder; a single file has none.', manifest.id);
        }
    };
    const reportsChanged = (docPath) => {
        for (const listener of [...reportListeners])
            listener({ docPath });
    };
    const reportEntry = (report) => {
        const { data: _data, ...entry } = report;
        void _data;
        return entry;
    };
    const notices = [];
    let noticeTimes = [];
    const exported = [];
    const pdfs = [];
    const clipboard = { text: '', html: null, image: null };
    const gridAnswers = [];
    const askAnswers = [];
    let reloads = 0;
    const asked = [];
    const revealed = [];
    const revealedEntries = [];
    const openedFolders = [];
    const openedInNewWindow = [];
    const lazyPages = [];
    const sounds = [];
    let pageLook = null;
    const typingListeners = new Set();
    const commandsRun = [];
    const declaredSounds = new Set((manifest.contributes.sounds ?? []).map((x) => x.id));
    const declaredFonts = new Set((manifest.contributes.fonts ?? []).map((x) => x.family));
    const pickedImages = [];
    const history = {
        repository: false,
        commits: [],
        branches: new Map([['main', null]]),
        current: 'main',
        tags: new Map(),
        remotes: new Map(),
        syncs: []
    };
    let netCalls = 0;
    const toolHandlers = new Map();
    const declaredModelTools = new Set((manifest.contributes.modelTools ?? []).map((t) => t.id));
    const modelToolHandlers = new Map();
    let promptContextHandler = null;
    let rewriteMarksHandler = null;
    const contextProviders = new Map();
    const contextFileSets = new Map();
    const declaredContext = new Map((manifest.contributes.contextProviders ?? []).map((p) => [p.id, p.files ?? []]));
    const modelToolDetails = new Map();
    const declaredProviders = new Set((manifest.contributes.paletteProviders ?? []).map((d) => d.id));
    const paletteItems = new Map();
    const runHandlers = new Map();
    const paletteRefreshHandlers = new Map();
    let project = options.project ?? null;
    const opens = [];
    const folders = new Set();
    const created = [];
    const renames = [];
    const copies = [];
    const trashed = [];
    const participants = new Set();
    const imageDestinationHandlers = new Set();
    const textReplacementPairs = [];
    const rowActionHandlers = new Map();
    const begunRowActions = [];
    const searches = [];
    const searchFolders = [];
    let searchGate = null;
    let latestSearch = 0;
    const selections = [];
    const inputHandlers = new Map();
    const reorderHandlers = new Map();
    const itemEditHandlers = new Map();
    const checkHandlers = new Map();
    const formChangeHandlers = new Map();
    const diffActionHandlers = new Map();
    const formSubmitHandlers = new Map();
    const shown = [];
    const shownFocus = [];
    const closed = [];
    /** The live `surfaces.closeSignal` controllers by surface ID (67.5). */
    const modelWaiters = new Set();
    const closeControllers = new Map();
    const abortSurface = (id) => {
        const set = closeControllers.get(id);
        closeControllers.delete(id);
        for (const controller of set ?? [])
            controller.abort();
    };
    const changedListeners = new Set();
    const selectionListeners = new Set();
    let selection = { from: 0, to: 0, origin: 'plugin' };
    const currentSelection = () => {
        if (text === null)
            return null;
        const clamp = (n) => Math.min(Math.max(0, n), text?.length ?? 0);
        return { from: clamp(selection.from), to: clamp(selection.to), origin: selection.origin };
    };
    const fireChanged = () => {
        for (const listener of [...changedListeners])
            listener();
    };
    const under = (path, target) => path === target || path.startsWith(`${target}/`);
    /** Every file path, the open document included. */
    const allPaths = () => {
        const out = new Set(files.keys());
        if (openPath !== undefined)
            out.add(openPath);
        return [...out];
    };
    /** The project's saved manual orders (Epic 46), as main keeps them in `.veneer/order.json`. */
    const savedOrders = new Map();
    const parentOf = (path) => path.slice(0, Math.max(0, path.lastIndexOf('/')));
    const leafOf = (path) => path.slice(path.lastIndexOf('/') + 1);
    const orderChanged = async (folder) => {
        await emitEvent({ type: 'vault:order-changed', folder });
    };
    /** Main's rename hook: the orders follow a rename or move. */
    const followRename = async (from, to) => {
        const touched = new Set();
        for (const [folder, names] of [...savedOrders]) {
            if (!under(folder, from))
                continue;
            savedOrders.delete(folder);
            savedOrders.set(to + folder.slice(from.length), names);
            touched.add(to + folder.slice(from.length));
        }
        const fromFolder = parentOf(from);
        const toFolder = parentOf(to);
        const entry = savedOrders.get(fromFolder);
        if (entry !== undefined && entry.includes(leafOf(from))) {
            if (fromFolder === toFolder) {
                savedOrders.set(fromFolder, entry.map((n) => (n === leafOf(from) ? leafOf(to) : n)));
            }
            else {
                const left = entry.filter((n) => n !== leafOf(from));
                if (left.length > 0)
                    savedOrders.set(fromFolder, left);
                else
                    savedOrders.delete(fromFolder);
                const target = savedOrders.get(toFolder);
                if (target !== undefined)
                    savedOrders.set(toFolder, [...target, leafOf(to)]);
                touched.add(toFolder);
            }
            touched.add(fromFolder);
        }
        for (const folder of touched)
            await orderChanged(folder);
    };
    /** Main's trash hook: the trashed names leave the orders. */
    const followTrash = async (path) => {
        const touched = new Set();
        for (const folder of [...savedOrders.keys()]) {
            if (!under(folder, path))
                continue;
            savedOrders.delete(folder);
            touched.add(folder);
        }
        const entry = savedOrders.get(parentOf(path));
        if (entry !== undefined && entry.includes(leafOf(path))) {
            const left = entry.filter((n) => n !== leafOf(path));
            if (left.length > 0)
                savedOrders.set(parentOf(path), left);
            else
                savedOrders.delete(parentOf(path));
            touched.add(parentOf(path));
        }
        for (const folder of touched)
            await orderChanged(folder);
    };
    /** What is at `path`: a file, a folder (made empty, or holding a file), or nothing. */
    const kindAt = (path) => {
        if (allPaths().includes(path))
            return 'file';
        if (folders.has(path) || allPaths().some((p) => p.startsWith(`${path}/`)))
            return 'folder';
        return null;
    };
    /** Main's checks for a new path: a project, inside it, a name not starting with a dot. */
    const checkNew = (path) => {
        const base = path.split('/').pop() ?? '';
        if (project?.kind !== 'project' ||
            path.startsWith('/') ||
            path.split('/').includes('..') ||
            base === '' ||
            base.startsWith('.')) {
            throw veneerError(VAULT_ERROR.outOfScope, 'that name is not allowed', manifest.id);
        }
        if (kindAt(path) !== null) {
            throw veneerError(VAULT_ERROR.exists, 'that name is already taken', manifest.id);
        }
    };
    const undeclared = (id) => veneerError(PLUGIN_ERROR.undeclaredContribution, `${id} is not declared in the manifest`, manifest.id);
    const checkProvider = (id) => {
        if (!declaredProviders.has(id))
            throw undeclared(id);
    };
    /** Adds `handler` to `id`'s set in `map`, tracked for unload. */
    const addHandler = (map, id, handler) => {
        const set = map.get(id) ?? new Set();
        map.set(id, set);
        set.add(handler);
        return track(() => set.delete(handler));
    };
    /** History needs a project, as the real one does: a loose file rejects (no project set is fine). */
    const historyRoot = () => {
        if (project?.kind === 'loose') {
            throw veneerError(HISTORY_ERROR.noProject, 'History needs a project folder.', manifest.id);
        }
    };
    /** Project data needs a project, as the real one does: a loose file rejects. */
    const projectDataProject = () => {
        if (project?.kind === 'loose') {
            throw veneerError(PROJECT_DATA_ERROR.noProject, 'Project data needs a project folder; a single file has none.', manifest.id);
        }
    };
    /** The project folder needs a declared name and a project, and a path as the real one checks it. */
    const folderReady = (...paths) => {
        if (manifest.projectFolder === undefined) {
            throw veneerError(PROJECT_FOLDER_ERROR.undeclared, 'api.projectFolder needs the manifest to name a projectFolder', manifest.id);
        }
        if (project?.kind === 'loose') {
            throw veneerError(PROJECT_FOLDER_ERROR.noProject, 'A plugin project folder needs a project folder; a single file has none.', manifest.id);
        }
        for (const path of paths) {
            const parts = typeof path === 'string' ? path.split('/') : [''];
            if (typeof path !== 'string' ||
                path.length === 0 ||
                path.includes('\\') ||
                parts.some((part) => part === '' || part === '.' || part === '..')) {
                throw veneerError(PROJECT_FOLDER_ERROR.badPath, 'That project folder path is not valid.');
            }
        }
    };
    const folderFile = (path) => {
        if (!path.endsWith('.json') && !path.endsWith('.md')) {
            throw veneerError(PROJECT_FOLDER_ERROR.badPath, 'That project folder path is not valid.');
        }
    };
    const historyRepo = () => {
        historyRoot();
        if (!history.repository) {
            throw veneerError(HISTORY_ERROR.notRepository, 'This project has no history yet.', manifest.id);
        }
    };
    const plainCommit = (c) => ({
        id: c.id,
        message: c.message,
        body: c.body,
        author: { ...c.author },
        date: c.date,
        parents: [...c.parents]
    });
    const commitById = (id) => id === null ? undefined : history.commits.find((c) => c.id === id);
    const headCommit = () => commitById(history.branches.get(history.current) ?? null);
    /** The closed files plus the open document's current text, as a save would commit them. */
    const currentFiles = () => {
        const snapshot = Object.fromEntries(files);
        if (openPath !== undefined && text !== null)
            snapshot[openPath] = text;
        return snapshot;
    };
    /** The project's files become `next` (a switch or merge); the open document follows. */
    const loadFiles = (next) => {
        files.clear();
        for (const [path, content] of Object.entries(next))
            if (path !== openPath)
                files.set(path, content);
        if (openPath !== undefined)
            text = next[openPath] ?? null;
        fireChanged();
    };
    const ancestors = (id) => {
        const seen = new Set();
        const queue = [id];
        while (queue.length > 0) {
            const c = commitById(queue.pop() ?? null);
            if (c === undefined || seen.has(c.id))
                continue;
            seen.add(c.id);
            queue.push(...c.parents);
        }
        return seen;
    };
    const requireFakeBranch = (name) => {
        if (!history.branches.has(name)) {
            throw veneerError(HISTORY_ERROR.notFound, 'There is no branch with that name.', manifest.id);
        }
    };
    const requireFakeClean = (doing) => {
        if (!sameFiles(headCommit()?.files ?? {}, currentFiles())) {
            throw veneerError(HISTORY_ERROR.uncommitted, `Save a point before ${doing}.`, manifest.id);
        }
    };
    const addCommit = (message, parents, snapshot, branch) => {
        const cut = message.indexOf('\n');
        const commit = {
            id: (history.commits.length + 1).toString(16).padStart(40, '0'),
            message: cut === -1 ? message : message.slice(0, cut).trim(),
            body: cut === -1 ? '' : message.slice(cut + 1).trim(),
            author: { name: 'Fake Writer', email: 'writer@example.com' },
            date: new Date().toISOString(),
            parents,
            files: snapshot
        };
        history.commits.push(commit);
        history.branches.set(branch, commit.id);
        const plain = plainCommit(commit);
        void emitEvent({ type: 'history:saved', commit: plain });
        return plain;
    };
    const sameFiles = (a, b) => {
        const keys = Object.keys(a);
        return keys.length === Object.keys(b).length && keys.every((k) => a[k] === b[k]);
    };
    const emitEvent = async (event) => {
        for (const listener of [...(listeners.get(event.type) ?? [])])
            await listener(event);
    };
    const checkSurface = (id) => {
        if (!declaredSurfaces.has(id)) {
            throw veneerError(PLUGIN_ERROR.undeclaredContribution, `${id} is not declared in the manifest`, manifest.id);
        }
    };
    const settingOf = (id) => {
        const declaration = declaredSettings.get(id);
        // The page's view modes may be read by any plugin (0.55.0); the fake host has them off.
        if (declaration === undefined &&
            (id === 'editor:typewriter-mode' || id === 'editor:focus-mode')) {
            return settingValues.get(id) ?? false;
        }
        if (declaration === undefined) {
            throw veneerError(PLUGIN_ERROR.undeclaredContribution, `${id} is not declared in the manifest`, manifest.id);
        }
        return settingValues.get(id) ?? declaration.default;
    };
    const tagged = (err) => isVeneerError(err) ? { ...err, pluginId: manifest.id } : err;
    /** One edit to the open document, as `applyResult` would apply it. */
    const applyEdit = (changes) => {
        if (text === null) {
            throw veneerError(EDITOR_ERROR.unavailable, 'No document is open', manifest.id);
        }
        try {
            checkTextChanges(changes, text.length);
        }
        catch (err) {
            throw tagged(err);
        }
        if (changes.length === 0)
            return;
        text = applyChanges(text, changes);
        edits.push({ source, changes: changes.map((c) => ({ ...c })) });
        fireChanged();
    };
    const track = (undo) => {
        const disposable = {
            dispose: () => {
                if (!live.delete(disposable))
                    return;
                undo();
            }
        };
        live.add(disposable);
        return disposable;
    };
    const api = {
        pluginId: manifest.id,
        apiVersion: API_VERSION,
        commands: {
            handle(id, handler) {
                if (!declared.has(id)) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, `${id} is not declared in the manifest`, manifest.id);
                }
                if (handlers.has(id)) {
                    throw veneerError(PLUGIN_ERROR.duplicateHandler, `${id} already has a handler`, manifest.id);
                }
                handlers.set(id, handler);
                return track(() => handlers.delete(id));
            },
            async run(id) {
                commandsRun.push(id);
                const handler = handlers.get(id);
                if (handler === undefined) {
                    throw veneerError(PLUGIN_ERROR.unknownCommand, `${id} is not a command`, manifest.id);
                }
                await handler();
            }
        },
        sound: {
            play(id, soundOptions) {
                if (!declaredSounds.has(id)) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, `${id} is not declared in the manifest`, manifest.id);
                }
                sounds.push({ id, volume: soundOptions?.volume ?? 1, loop: false, stopped: false });
            },
            loop(id, soundOptions) {
                if (!declaredSounds.has(id)) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, `${id} is not declared in the manifest`, manifest.id);
                }
                const entry = { id, volume: soundOptions?.volume ?? 1, loop: true, stopped: false };
                sounds.push(entry);
                return track(() => {
                    entry.stopped = true;
                });
            }
        },
        tools: {
            handle(id, handler) {
                if (!declaredTools.has(id)) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, `${id} is not declared in the manifest`, manifest.id);
                }
                if (toolHandlers.has(id)) {
                    throw veneerError(PLUGIN_ERROR.duplicateHandler, `${id} already has a handler`, manifest.id);
                }
                toolHandlers.set(id, handler);
                return track(() => toolHandlers.delete(id));
            }
        },
        events: {
            on(name, listener) {
                const set = listeners.get(name) ?? new Set();
                listeners.set(name, set);
                set.add(listener);
                return track(() => set.delete(listener));
            }
        },
        editor: {
            registerHost(factory) {
                if (manifest.contributes.editorHost !== true) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, 'contributes.editorHost is not declared in the manifest', manifest.id);
                }
                if (hostFactory !== null) {
                    throw veneerError(EDITOR_ERROR.hostTaken, 'an editor host is already registered', manifest.id);
                }
                hostFactory = factory;
                return track(() => {
                    if (hostFactory === factory)
                        hostFactory = null;
                });
            },
            registerMode(id, extension) {
                if (!declaredModes.has(id)) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, `${id} is not declared in the manifest`, manifest.id);
                }
                if (modes.has(id)) {
                    throw veneerError(PLUGIN_ERROR.duplicateHandler, `${id} is already registered`, manifest.id);
                }
                modes.set(id, extension);
                return track(() => {
                    if (modes.get(id) === extension)
                        modes.delete(id);
                });
            },
            registerBlockRenderer(id, render) {
                if (!declaredRenderers.has(id)) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, `${id} is not declared in the manifest`, manifest.id);
                }
                if (blockRenderers.has(id)) {
                    throw veneerError(PLUGIN_ERROR.duplicateHandler, `${id} is already registered`, manifest.id);
                }
                blockRenderers.set(id, render);
                return track(() => {
                    if (blockRenderers.get(id) === render)
                        blockRenderers.delete(id);
                });
            },
            onRenderSyntax(id, render) {
                if (!declaredSyntax.has(id)) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, `${id} is not declared in the manifest`, manifest.id);
                }
                if (syntaxRenderers.has(id)) {
                    throw veneerError(PLUGIN_ERROR.duplicateHandler, `${id} is already registered`, manifest.id);
                }
                syntaxRenderers.set(id, render);
                return track(() => {
                    if (syntaxRenderers.get(id) === render)
                        syntaxRenderers.delete(id);
                });
            },
            onSyntaxClick(id, handler) {
                if (!declaredSyntax.has(id)) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, `${id} is not declared in the manifest`, manifest.id);
                }
                syntaxClicks.set(id, handler);
                return track(() => {
                    if (syntaxClicks.get(id) === handler)
                        syntaxClicks.delete(id);
                });
            },
            getText: () => text,
            getSelection: currentSelection,
            select(from, to) {
                if (text === null || !Number.isFinite(from) || !Number.isFinite(to))
                    return;
                selection = { from: Math.trunc(from), to: Math.trunc(to), origin: 'find' };
                const now = currentSelection();
                if (now === null)
                    return;
                for (const listener of [...selectionListeners])
                    listener(now);
            },
            edit(changes) {
                applyEdit(Array.isArray(changes) ? changes : [changes]);
            },
            onChanged(listener) {
                changedListeners.add(listener);
                return track(() => changedListeners.delete(listener));
            },
            onSelectionChanged(listener) {
                selectionListeners.add(listener);
                return track(() => selectionListeners.delete(listener));
            },
            onTyping(listener) {
                typingListeners.add(listener);
                return track(() => typingListeners.delete(listener));
            },
            setMarks(setId, next) {
                let others = 0;
                for (const [id, set] of marks)
                    if (id !== setId)
                        others += set.length;
                const checked = checkMarks(next, others);
                if (!checked.ok)
                    throw veneerError(PLUGIN_ERROR.badMarks, checked.message, manifest.id);
                if (checked.marks.length === 0)
                    marks.delete(setId);
                else
                    marks.set(setId, checked.marks);
            },
            onMarkClick(setId, handler) {
                return addHandler(markHandlers, setId, handler);
            },
            onKey(handler) {
                keyHandlers.add(handler);
                return track(() => keyHandlers.delete(handler));
            },
            onComplete(handler) {
                completeHandlers.add(handler);
                return track(() => completeHandlers.delete(handler));
            },
            setStatus(next) {
                statusText = cleanStatus(next);
            },
            setTextStyles(setId, next) {
                let others = 0;
                for (const [id, set] of textStyles)
                    if (id !== setId)
                        others += set.length;
                const checked = checkTextStyles(next, others);
                if (!checked.ok) {
                    throw veneerError(PLUGIN_ERROR.badTextStyles, checked.message, manifest.id);
                }
                if (checked.styles.length === 0)
                    textStyles.delete(setId);
                else
                    textStyles.set(setId, checked.styles);
            },
            setLineNotes(setId, next) {
                let others = 0;
                for (const [id, set] of lineNotes)
                    if (id !== setId)
                        others += set.length;
                const checked = checkLineNotes(next, others);
                if (!checked.ok) {
                    throw veneerError(PLUGIN_ERROR.badLineNotes, checked.message, manifest.id);
                }
                if (checked.notes.length === 0)
                    lineNotes.delete(setId);
                else
                    lineNotes.set(setId, checked.notes);
            }
        },
        vault: {
            async saveNow() {
                // The open document's text becomes what `read` returns, as a real save would.
                if (openPath !== undefined && text !== null)
                    files.set(openPath, text);
            },
            async readText(path) {
                if (!/\.(ya?ml|json|toml|html?|liquid|txt|csv|xml|bib|bibtex|csl)$/i.test(path) &&
                    !/(^|\/)sidebars\.(c|m)?(js|ts)$/.test(path)) {
                    throw veneerError(VAULT_ERROR.outOfScope, 'That kind of file cannot be read here', manifest.id);
                }
                const saved = files.get(path);
                if (saved === undefined) {
                    throw veneerError(VAULT_ERROR.readFailed, 'the file is missing or cannot be read', manifest.id);
                }
                return saved;
            },
            async writeText(path, text) {
                if (!/\.(ya?ml|json|toml|html?|liquid|txt|csv|xml|bib|bibtex|csl)$/i.test(path)) {
                    throw veneerError(VAULT_ERROR.outOfScope, 'That kind of file cannot be written here', manifest.id);
                }
                if (path === openPath) {
                    throw veneerError(VAULT_ERROR.documentOpen, 'That file is open in the editor', manifest.id);
                }
                files.set(path, text);
            },
            async readFile(path) {
                const bytes = options.binaryFiles?.[path];
                if (!/\.(png|jpe?g|gif|webp|svg|docx|epub|pdf)$/i.test(path) || bytes === undefined) {
                    throw veneerError(VAULT_ERROR.outOfScope, 'Only image, .docx, .epub, and .pdf files in the project can be read', manifest.id);
                }
                return bytes;
            },
            async read(path) {
                const saved = files.get(path);
                if (saved === undefined) {
                    throw veneerError(VAULT_ERROR.readFailed, 'the file is missing or cannot be read', manifest.id);
                }
                return saved;
            },
            async process(path, fn) {
                // Like the kernel: a non-string is a bad change, and endings become `\n`.
                const run = (before) => {
                    const next = fn(before);
                    if (typeof next !== 'string') {
                        throw veneerError(EDITOR_ERROR.badChange, 'process must return the new text', manifest.id);
                    }
                    return next.replace(/\r\n?/g, '\n');
                };
                if (openPath !== undefined && path === openPath && text !== null) {
                    const before = text;
                    const next = run(before);
                    if (next !== before) {
                        const span = changedSpan(before, next);
                        applyEdit([span]);
                    }
                    return next;
                }
                const before = files.get(path);
                if (before === undefined) {
                    throw veneerError(VAULT_ERROR.readFailed, 'the file does not exist', manifest.id);
                }
                const next = run(before);
                if (next !== before)
                    files.set(path, next);
                return next;
            },
            async saveImage(bytes, name) {
                // Predictable links: `image-<n>.png` for a paste, the dropped name otherwise.
                if (imageGate !== null)
                    await imageGate;
                if (imageFailure !== null) {
                    images.push({ bytes, name, link: null });
                    throw veneerError(imageFailure, 'the image could not be saved', manifest.id);
                }
                const file = name ?? `image-${images.length + 1}.png`;
                const stem = file.replace(/\.[^.]*$/, '');
                const link = file
                    .split('/')
                    .map((part) => encodeURIComponent(part).replace(/\(/g, '%28').replace(/\)/g, '%29'))
                    .join('/');
                images.push({ bytes, name, link });
                return { link, alt: stem.replace(/[\\[\]]/g, '\\$&') };
            },
            async saveAttachment(bytes, name) {
                if (imageGate !== null)
                    await imageGate;
                if (imageFailure !== null) {
                    attachments.push({ bytes, name, link: null });
                    throw veneerError(imageFailure, 'the file could not be saved', manifest.id);
                }
                if (bytes.byteLength > MAX_ATTACHMENT_BYTES) {
                    attachments.push({ bytes, name, link: null });
                    throw veneerError(VAULT_ERROR.tooLarge, 'the file is larger than 100 MB', manifest.id);
                }
                const link = name.includes(' ')
                    ? `<${name}>`
                    : name
                        .split('/')
                        .map((part) => encodeURIComponent(part).replace(/\(/g, '%28').replace(/\)/g, '%29'))
                        .join('/');
                attachments.push({ bytes, name, link });
                return { link, label: name.replace(/[\\[\]]/g, '\\$&') };
            },
            async create(path, initial = '') {
                checkNew(path);
                if (!FAKE_MARKDOWN.test(path)) {
                    throw veneerError(VAULT_ERROR.outOfScope, 'only markdown can be created', manifest.id);
                }
                files.set(path, initial);
                created.push(path);
                await emitEvent({ type: 'vault:created', path, kind: 'file' });
            },
            async createFolder(path) {
                checkNew(path);
                folders.add(path);
                created.push(path);
                await emitEvent({ type: 'vault:created', path, kind: 'folder' });
            },
            async rename(from, to) {
                const kind = kindAt(from);
                if (kind === null) {
                    throw veneerError(VAULT_ERROR.readFailed, 'the file does not exist', manifest.id);
                }
                if (from === to)
                    return;
                if (kind === 'folder' && to.startsWith(`${from}/`)) {
                    throw veneerError(VAULT_ERROR.outOfScope, 'a folder can’t move into itself', manifest.id);
                }
                checkNew(to);
                const move = (path) => under(path, from) ? to + path.slice(from.length) : path;
                for (const [path, content] of [...files]) {
                    if (!under(path, from))
                        continue;
                    files.delete(path);
                    files.set(move(path), content);
                }
                for (const folder of [...folders]) {
                    if (!under(folder, from))
                        continue;
                    folders.delete(folder);
                    folders.add(move(folder));
                }
                if (openPath !== undefined)
                    openPath = move(openPath);
                const rename = { from, to, kind };
                renames.push(rename);
                await followRename(from, to);
                for (const participant of [...participants])
                    await participant({ ...rename });
                await emitEvent({ type: 'vault:renamed', ...rename });
            },
            async copy(from, to) {
                if (kindAt(from) !== 'file') {
                    throw veneerError(VAULT_ERROR.readFailed, 'the file does not exist', manifest.id);
                }
                checkNew(to);
                if (kindAt(to) !== null)
                    throw veneerError(VAULT_ERROR.exists, 'that name is taken', manifest.id);
                files.set(to, files.get(from) ?? '');
                copies.push({ from, to });
                await emitEvent({ type: 'vault:created', path: to, kind: 'file' });
            },
            async trash(path) {
                const kind = kindAt(path);
                if (kind === null) {
                    throw veneerError(VAULT_ERROR.readFailed, 'the file does not exist', manifest.id);
                }
                for (const key of [...files.keys()])
                    if (under(key, path))
                        files.delete(key);
                for (const folder of [...folders])
                    if (under(folder, path))
                        folders.delete(folder);
                if (openPath !== undefined && under(openPath, path)) {
                    openPath = undefined;
                    text = null;
                }
                trashed.push(path);
                await followTrash(path);
                await emitEvent({ type: 'vault:trashed', path, kind });
            },
            onImageDestination(handler) {
                imageDestinationHandlers.add(handler);
                return track(() => imageDestinationHandlers.delete(handler));
            },
            onRename(participant) {
                participants.add(participant);
                return track(() => participants.delete(participant));
            },
            async list() {
                if (project === null)
                    return [];
                const paths = new Set(files.keys());
                for (const bin of Object.keys(options.binaryFiles ?? {}))
                    paths.add(bin);
                if (openPath !== undefined)
                    paths.add(openPath);
                for (const folder of folders)
                    paths.add(`${folder}/`);
                const out = [];
                if (project.kind === 'loose') {
                    if (openPath !== undefined) {
                        out.push({ path: openPath, name: openPath.split('/').pop() ?? openPath, kind: 'file' });
                    }
                    return out;
                }
                const listed = new Set();
                for (const path of [...paths].sort()) {
                    const parts = path.split('/');
                    for (let i = 1; i < parts.length; i++) {
                        const folder = parts.slice(0, i).join('/');
                        if (listed.has(folder))
                            continue;
                        listed.add(folder);
                        out.push({ path: folder, name: parts[i - 1], kind: 'folder' });
                    }
                    const name = parts[parts.length - 1];
                    if (FAKE_MARKDOWN.test(path))
                        out.push({ path, name, kind: 'file' });
                    else if (FAKE_IMAGE.test(path))
                        out.push({ path, name, kind: 'image' });
                }
                return out;
            },
            async search(query, searchOptions) {
                if (typeof query !== 'string' || query.length > MAX_SEARCH_QUERY) {
                    throw veneerError(VAULT_ERROR.outOfScope, 'the query is too long', manifest.id);
                }
                if (query === '')
                    return [];
                searches.push(query);
                const folder = searchOptions?.folder ?? '';
                if (folder.startsWith('/') || folder.split('/').includes('..')) {
                    throw veneerError(VAULT_ERROR.outOfScope, 'that folder is outside the project', manifest.id);
                }
                searchFolders.push(folder);
                const mine = ++latestSearch;
                if (searchGate !== null)
                    await searchGate;
                if (mine !== latestSearch) {
                    throw veneerError(VAULT_ERROR.superseded, 'a newer search started', manifest.id);
                }
                if (project === null)
                    return [];
                const docs = new Map();
                if (project.kind === 'project') {
                    for (const [path, content] of files)
                        if (FAKE_MARKDOWN.test(path))
                            docs.set(path, content);
                }
                if (openPath !== undefined && text !== null)
                    docs.set(openPath, text);
                const out = [];
                let left = MAX_SEARCH_MATCHES;
                // Folder by folder, names by code unit, like the worker (`a/y.md` before `a.md`).
                const byFolder = (a, b) => {
                    const x = a.split('/');
                    const y = b.split('/');
                    for (let i = 0; i < Math.min(x.length, y.length); i++) {
                        if (x[i] !== y[i])
                            return x[i] < y[i] ? -1 : 1;
                    }
                    return x.length - y.length;
                };
                const inFolder = (p) => folder === '' || p.startsWith(`${folder}/`);
                for (const path of [...docs.keys()].filter(inFolder).sort(byFolder)) {
                    if (left <= 0)
                        break;
                    const matches = findInText((docs.get(path) ?? '').replace(/\r\n?/g, '\n'), query, left);
                    if (matches.length === 0)
                        continue;
                    left -= matches.length;
                    out.push({ path, matches });
                }
                return out;
            },
            async query(query) {
                const clean = fakeQueryCheck(query);
                if (clean === null) {
                    throw veneerError(VAULT_ERROR.outOfScope, 'That query is not valid', manifest.id);
                }
                const docs = new Map();
                if (project?.kind === 'project') {
                    for (const [path, content] of files)
                        if (FAKE_MARKDOWN.test(path))
                            docs.set(path, content);
                }
                // The index holds what was saved, not unsaved typing.
                if (openPath !== undefined &&
                    text !== null &&
                    (project?.kind === 'loose' || !docs.has(openPath))) {
                    docs.set(openPath, files.get(openPath) ?? text);
                }
                return fakeQuery([...docs].map(([path, content]) => fakeIndexEntry(path, content)), clean);
            },
            async order(folder) {
                const base = folder.replace(/\/+$/, '');
                const prefix = base === '' ? '' : `${base}/`;
                const names = new Set();
                for (const p of [...allPaths(), ...folders]) {
                    if (!p.startsWith(prefix) || p === base)
                        continue;
                    names.add(p.slice(prefix.length).split('/')[0]);
                }
                const sorted = [...names].sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
                const rank = savedOrders.get(base) ?? [];
                return [...rank.filter((n) => names.has(n)), ...sorted.filter((n) => !rank.includes(n))];
            },
            async setOrder(folder, names) {
                if (project?.kind !== 'project') {
                    throw veneerError(VAULT_ERROR.noProject, 'A single file has no project order', manifest.id);
                }
                const base = folder.replace(/\/+$/, '');
                const clean = [...new Set(names.filter((n) => n !== '' && !n.includes('/')))];
                const before = JSON.stringify(savedOrders.get(base));
                if (clean.length === 0)
                    savedOrders.delete(base);
                else
                    savedOrders.set(base, clean);
                if (JSON.stringify(savedOrders.get(base)) !== before)
                    await orderChanged(base);
            },
            async orders() {
                return Object.fromEntries([...savedOrders].map(([k, v]) => [k, [...v]]));
            },
            async backlinks(path) {
                if (typeof path !== 'string' || path === '' || path.length > MAX_QUERY_TEXT) {
                    throw veneerError(VAULT_ERROR.outOfScope, 'That path is not valid', manifest.id);
                }
                if (project?.kind !== 'project')
                    return [];
                const prefix = `${path}/`;
                return [...files]
                    .filter(([p]) => FAKE_MARKDOWN.test(p))
                    .map(([p, content]) => fakeIndexEntry(p, content))
                    .filter((e) => e.links.some((l) => l === path || l.startsWith(prefix)))
                    .map((e) => e.path)
                    .sort(fakeByFolder);
            }
        },
        workspace: {
            projectType: () => {
                const type = options.projectType;
                if (type === undefined || type === null)
                    return null;
                // Like the kernel: suggestions set for the type or a parent ride on the fields.
                const suggested = new Map();
                for (const id of [...type.chain].reverse()) {
                    for (const [key, values] of fieldSuggestions.get(id) ?? [])
                        suggested.set(key, values);
                }
                if (suggested.size === 0)
                    return type;
                return {
                    ...type,
                    frontmatter: type.frontmatter.map((f) => {
                        const values = suggested.get(f.key);
                        return values === undefined ? f : { ...f, suggestions: [...values] };
                    })
                };
            },
            setFieldSuggestions(typeId, key, values) {
                if (typeof typeId !== 'string' || typeof key !== 'string') {
                    throw veneerError(WORKSPACE_ERROR.badSuggestions, 'Name a project type and a key', manifest.id);
                }
                let clean;
                try {
                    clean = cleanFieldSuggestions(values);
                }
                catch (err) {
                    throw isVeneerError(err) ? veneerError(err.code, err.message, manifest.id) : err;
                }
                const forType = fieldSuggestions.get(typeId) ?? new Map();
                fieldSuggestions.set(typeId, forType);
                forType.set(key, clean);
                for (const h of [...suggestionHandlers])
                    h();
                return {
                    dispose: () => {
                        if (forType.get(key) !== clean)
                            return;
                        forType.delete(key);
                        for (const h of [...suggestionHandlers])
                            h();
                    }
                };
            },
            onFieldSuggestionsChanged(handler) {
                suggestionHandlers.add(handler);
                return { dispose: () => void suggestionHandlers.delete(handler) };
            },
            async createFromTemplate(templateId, templateOptions) {
                const template = options.projectType?.templates?.find((t) => t.id === templateId);
                if (template === undefined) {
                    throw veneerError(WORKSPACE_ERROR.noTemplate, 'No such template', manifest.id);
                }
                let when = new Date();
                if (templateOptions?.date !== undefined) {
                    const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(templateOptions.date);
                    const asked = parts === null ? null : new Date(+parts[1], +parts[2] - 1, +parts[3]);
                    if (asked === null || asked.getDate() !== Number(parts?.[3])) {
                        throw veneerError(WORKSPACE_ERROR.badDate, 'date must be an ISO date', manifest.id);
                    }
                    when = asked;
                }
                const fill = (text) => text
                    .replace(/\{\{title\}\}/g, templateOptions?.title ?? '')
                    .replace(/\{\{date:([^}]*)\}\}/g, (_m, format) => formatDatePattern(format, when));
                const pattern = templateOptions?.pattern ?? template.pattern;
                if (!pattern.endsWith('.md') ||
                    pattern.split('/').some((part) => part === '' || part.startsWith('.'))) {
                    throw veneerError(WORKSPACE_ERROR.badPattern, 'that name pattern is not usable', manifest.id);
                }
                const bodyText = templateOptions?.body ?? template.body ?? '';
                const name = fill(pattern);
                const intoFolder = templateOptions?.folder ?? template.folder;
                if (intoFolder !== undefined &&
                    (intoFolder.startsWith('/') ||
                        intoFolder.includes('\\') ||
                        (intoFolder !== '' &&
                            intoFolder.split('/').some((part) => part === '' || part.startsWith('.'))))) {
                    throw veneerError(WORKSPACE_ERROR.badPattern, 'that folder is not usable', manifest.id);
                }
                const path = intoFolder === undefined || intoFolder === '' ? name : `${intoFolder}/${name}`;
                if (!files.has(path)) {
                    if (templateOptions?.lazy === true)
                        lazyPages.push({ path, text: fill(bodyText) });
                    else
                        files.set(path, fill(bodyText));
                }
                return path;
            },
            async pick(pickOptions) {
                return pickOptions.items[0]?.id ?? null;
            },
            async obsidianDailyNotes() {
                return options.obsidianDailyNotes === undefined || options.obsidianDailyNotes === null
                    ? null
                    : { ...options.obsidianDailyNotes };
            },
            setPageLook(look) {
                if (look !== null && look.font !== undefined && !declaredFonts.has(look.font)) {
                    throw veneerError(WORKSPACE_ERROR.badLook, 'that font is not declared', manifest.id);
                }
                pageLook = look === null ? null : { ...look };
            },
            current: () => ({
                project: project === null ? null : { ...project },
                document: openPath ?? null
            }),
            async open(path, options) {
                const escapes = path.split('/').includes('..') || (path.startsWith('/') && project?.kind !== 'loose');
                // A document is markdown or a file type a plugin declared (`documentTypes`, Story 53.1).
                const ownTypes = (manifest.documentTypes ?? []).map((t) => t.extension.toLowerCase());
                const extension = /\.([A-Za-z0-9]+)$/.exec(path)?.[1]?.toLowerCase() ?? '';
                const isDocument = extension === 'md' || extension === 'markdown' || ownTypes.includes(extension);
                if (project === null || escapes || !isDocument) {
                    throw veneerError(VAULT_ERROR.outOfScope, 'That file is outside the project', manifest.id);
                }
                if (project.kind === 'loose' && path !== openPath) {
                    throw veneerError(VAULT_ERROR.outOfScope, 'That file is outside the vault', manifest.id);
                }
                const next = path === openPath ? text : files.get(path);
                if (next === undefined) {
                    throw veneerError(VAULT_ERROR.readFailed, 'the file does not exist', manifest.id);
                }
                if (options?.newWindow === true) {
                    if (files.get(path) === undefined && path !== openPath) {
                        throw veneerError(VAULT_ERROR.readFailed, 'the file does not exist', manifest.id);
                    }
                    openedInNewWindow.push(path);
                    return;
                }
                const select = options?.select;
                if (select !== undefined)
                    selections.push({ path, from: select.from, to: select.to });
                const moveSelection = () => {
                    if (select === undefined)
                        return;
                    selection = { from: select.from, to: select.to, origin: 'find' };
                    const now = currentSelection();
                    if (now !== null)
                        for (const listener of [...selectionListeners])
                            listener(now);
                };
                // The open document only moves its selection; it isn't reopened.
                if (path === openPath && select !== undefined)
                    return moveSelection();
                if (openPath !== undefined && openPath !== path && text !== null)
                    files.set(openPath, text);
                files.delete(path);
                openPath = path;
                marks.clear();
                textStyles.clear();
                lineNotes.clear();
                statusText = '';
                text = next;
                opens.push(path);
                selection = { from: 0, to: 0, origin: 'plugin' };
                fireChanged();
                await emitEvent({ type: 'document:opened', path });
                moveSelection();
            },
            async openExternal(url) {
                const ok = /^(https?|obsidian|joplin):\/\//.test(String(url));
                if (!ok) {
                    throw veneerError('workspace/refused', 'That kind of address does not open.', manifest.id);
                }
                openedExternal.push(String(url));
            },
            async pickImages() {
                return pickedImages.shift() ?? [];
            },
            async textReplacements() {
                return textReplacementPairs.map((p) => ({ ...p }));
            },
            async reveal(path) {
                if (project === null || path.startsWith('/') || path.split('/').includes('..')) {
                    throw veneerError(VAULT_ERROR.outOfScope, 'That file is outside the project', manifest.id);
                }
                revealedEntries.push(path);
            },
            async openFolder(path, folderOptions) {
                if (project === null || path.startsWith('/') || path.split('/').includes('..')) {
                    throw veneerError(VAULT_ERROR.outOfScope, 'That file is outside the project', manifest.id);
                }
                openedFolders.push({ path, newWindow: folderOptions?.newWindow === true });
            },
            async revealImage(path) {
                if (!/\.(png|jpe?g|gif|webp|svg|bmp|avif)$/i.test(path) ||
                    path.startsWith('/') ||
                    path.split('/').includes('..')) {
                    throw veneerError(CLIPBOARD_ERROR.badImage, 'That is not an image in the project.', manifest.id);
                }
                revealed.push(path);
            },
            async ask(options) {
                asked.push(options);
                const next = askAnswers.shift();
                return next === undefined ? null : next;
            },
            async pickGrid() {
                const next = gridAnswers.shift();
                return next === undefined ? null : next;
            },
            async openFolderAsProject() {
                if (openPath === undefined) {
                    throw veneerError(VAULT_ERROR.unknownDocument, 'No document is open', manifest.id);
                }
                if (project?.kind !== 'loose') {
                    throw veneerError(VAULT_ERROR.outOfScope, 'The document is already in a project', manifest.id);
                }
                const parts = openPath.split('/');
                const name = parts[parts.length - 1];
                project = { name: parts[parts.length - 2] || 'Root', kind: 'project' };
                openPath = name;
                const event = { type: 'project:switched', ...project };
                await emitEvent(event);
            }
        },
        palette: {
            setItems(id, items) {
                checkProvider(id);
                const clean = cleanPaletteItems(items);
                if (clean === null) {
                    throw veneerError(PLUGIN_ERROR.badItems, `${id} got malformed items`, manifest.id);
                }
                paletteItems.set(id, clean);
            },
            onRun(id, handler) {
                checkProvider(id);
                return addHandler(runHandlers, id, handler);
            },
            onRefresh(id, handler) {
                checkProvider(id);
                return addHandler(paletteRefreshHandlers, id, handler);
            }
        },
        providers: {
            async complete(request, signal) {
                let out = '';
                await this.stream(request, (piece) => (out += piece), signal);
                return out;
            },
            async stream(request, onText, signal) {
                if (options.aiFeatures === false) {
                    throw veneerError('ai/off', 'AI features are off in Settings.', manifest.id);
                }
                if (!needsModel) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, 'api.providers needs a tool that declares needsProvider', manifest.id);
                }
                if (signal?.aborted === true) {
                    throw veneerError('canceled', 'The request was canceled.', manifest.id);
                }
                const failure = options.providerFailure ?? null;
                if (failure !== null)
                    throw veneerError(failure.code, failure.message, manifest.id);
                const replies = options.replies ?? [];
                if (replies.length === 0) {
                    throw veneerError('provider/none', 'No model provider is set up yet.', manifest.id);
                }
                modelRequests.push(request);
                if (options.slowModel === true) {
                    await new Promise((resolve, reject) => {
                        const stop = () => {
                            reject(veneerError('canceled', 'The request was canceled.', manifest.id));
                        };
                        if (signal?.aborted === true)
                            return stop();
                        signal?.addEventListener('abort', stop, { once: true });
                        modelWaiters.add(() => {
                            signal?.removeEventListener('abort', stop);
                            resolve();
                        });
                    });
                }
                const reply = replies[Math.min(modelCalls, replies.length - 1)];
                modelCalls += 1;
                for (const piece of typeof reply === 'string' ? [reply] : reply)
                    onText(piece);
            },
            async image(request, signal) {
                if (options.aiFeatures === false) {
                    throw veneerError('ai/off', 'AI features are off in Settings.', manifest.id);
                }
                if (!needsModel) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, 'api.providers needs a tool that declares needsProvider', manifest.id);
                }
                if (signal?.aborted === true) {
                    throw veneerError('canceled', 'The request was canceled.', manifest.id);
                }
                const replies = options.imageReplies ?? [];
                if (replies.length === 0) {
                    throw veneerError('provider/none', 'No image provider is set up yet.', manifest.id);
                }
                const reply = replies[Math.min(imageCalls, replies.length - 1)];
                imageCalls += 1;
                if (reply !== 'ok')
                    throw veneerError(reply.code, reply.message, manifest.id);
                imageRequests.push(request);
                const png = (n) => new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, n]);
                return {
                    images: Array.from({ length: request.count ?? 1 }, (_, i) => png(i)),
                    mime: 'image/png'
                };
            }
        },
        chat: {
            open(chatOptions) {
                if (options.aiFeatures === false) {
                    return Promise.reject(veneerError(PLUGIN_ERROR.unavailable, 'AI features are off', manifest.id));
                }
                const skill = chatOptions?.skill;
                if (skill !== undefined &&
                    !(skill.startsWith(`${manifest.id}:`) ||
                        skill.startsWith('skill.user:') ||
                        skill.startsWith('skill.project:'))) {
                    return Promise.reject(veneerError(CHAT_ERROR.skillNotAllowed, 'A plugin can open the chat only with its own skill or one of the writer’s', manifest.id));
                }
                chatOpened.push({ ...chatOptions });
                return Promise.resolve();
            },
            onSessionEnded(handler) {
                chatEndHandlers.add(handler);
                return track(() => chatEndHandlers.delete(handler));
            }
        },
        speech: {
            status() {
                if (manifest.speech === undefined)
                    return Promise.reject(undeclared('speech'));
                return Promise.resolve(options.speech?.status ?? 'ready');
            },
            listen(listenOptions) {
                if (!speechCanListen())
                    return Promise.reject(undeclared('speech'));
                if (options.speech?.failure !== undefined) {
                    return Promise.reject(veneerError(options.speech.failure, 'Speech failed', manifest.id));
                }
                if (listenOptions?.signal?.aborted === true)
                    return Promise.resolve(null);
                speechListens += 1;
                const next = speechHeard.length > 0 ? speechHeard.shift() : '';
                return Promise.resolve(next === null || next === undefined ? null : { text: next });
            },
            read(readOptions) {
                if (!speechCanRead())
                    return Promise.reject(undeclared('speech'));
                if (readOptions?.from !== 'caret' && readOptions?.from !== 'selection') {
                    return Promise.reject(veneerError('speech/failed', '`from` must be "caret" or "selection"', manifest.id));
                }
                if (options.speech?.readFailure !== undefined) {
                    return Promise.reject(veneerError(options.speech.readFailure, 'Reading aloud failed', manifest.id));
                }
                if (options.speech?.readNothing === true)
                    return Promise.resolve(null);
                const skip = readOptions.skip;
                if (skip !== undefined &&
                    !(Array.isArray(skip) &&
                        skip.length <= 5000 &&
                        skip.every((r) => Number.isInteger(r.from) && Number.isInteger(r.to) && r.from >= 0 && r.to >= r.from))) {
                    return Promise.reject(veneerError('speech/bad-skip', '`skip` must be a list of at most 5,000 { from, to } ranges', manifest.id));
                }
                speechReads.push({ from: readOptions.from, ...(skip === undefined ? {} : { skip }) });
                readTurn += 1;
                for (const watcher of [...readEndWatchers])
                    watcher();
                const turn = readTurn;
                const mine = () => turn === readTurn && readStatus.state !== 'idle';
                setRead({ state: 'reading', speed: readStatus.speed });
                const ended = new Promise((resolve) => {
                    const check = () => {
                        if (readStatus.state === 'idle' || turn !== readTurn) {
                            readEndWatchers.delete(check);
                            resolve();
                        }
                    };
                    readEndWatchers.add(check);
                });
                const control = (name, run) => {
                    if (!mine())
                        return;
                    speechReadControls.push(name);
                    run();
                };
                const handle = {
                    stop: () => control('stop', () => setRead({ ...readStatus, state: 'idle' })),
                    pause: () => control('pause', () => setRead({ ...readStatus, state: 'paused' })),
                    resume: () => control('resume', () => setRead({ ...readStatus, state: 'reading' })),
                    back: () => control('back', () => undefined),
                    forward: () => control('forward', () => undefined),
                    setSpeed: (speed) => Number.isFinite(speed) &&
                        control(`setSpeed:${speed}`, () => setRead({ ...readStatus, speed: Math.min(2, Math.max(0.5, speed)) })),
                    ended
                };
                return Promise.resolve(handle);
            },
            readStatus() {
                if (!speechCanRead())
                    return Promise.reject(undeclared('speech'));
                return Promise.resolve({ ...readStatus });
            },
            onReadChanged(handler) {
                if (!speechCanRead())
                    throw undeclared('speech');
                readListeners.add(handler);
                return track(() => readListeners.delete(handler));
            },
            pronunciations() {
                if (!speechCanRead())
                    return Promise.reject(undeclared('speech'));
                return Promise.resolve(Object.fromEntries(pronunciations));
            },
            setPronunciation(word, soundsLike) {
                if (!speechCanRead())
                    return Promise.reject(undeclared('speech'));
                const key = typeof word === 'string' ? word.trim().toLowerCase() : '';
                const says = typeof soundsLike === 'string'
                    ? soundsLike.trim().toLowerCase().replace(/\s+/g, ' ')
                    : null;
                const plain = /^[a-z]+(?:'[a-z]+)*$/;
                if (key.length > 40 ||
                    !plain.test(key) ||
                    (soundsLike !== null &&
                        (says === null || says.length > 60 || !/^[a-z' -]*[a-z][a-z' -]*$/.test(says)))) {
                    return Promise.reject(veneerError('speech/bad-word', 'That is not a word to teach the voice', manifest.id));
                }
                if (says === null)
                    pronunciations.delete(key);
                else
                    pronunciations.set(key, says);
                return Promise.resolve();
            },
            sayOnce(text) {
                if (!speechCanRead())
                    return Promise.reject(undeclared('speech'));
                if (typeof text !== 'string' || text.trim() === '' || text.length > 100) {
                    return Promise.reject(veneerError('speech/bad-word', 'Say a phrase of up to 100 characters', manifest.id));
                }
                said.push(text);
                return Promise.resolve();
            }
        },
        markdown: {
            renderHtml: (markdown, options) => renderMarkdownHtml(markdown, options)
        },
        yaml: {
            parse(text) {
                try {
                    return parseYaml(text);
                }
                catch (err) {
                    throw isVeneerError(err) ? veneerError(err.code, err.message, manifest.id) : err;
                }
            },
            stringify: (value) => stringifyYaml(value)
        },
        compile: {
            join: (joinOptions) => joinDocuments({
                list: () => api.vault.list(),
                order: (folder) => api.vault.order(folder),
                read: (path) => api.vault.read(path)
            }, joinOptions).catch((err) => {
                throw isVeneerError(err) ? veneerError(err.code, err.message, manifest.id) : err;
            }),
            toDocx: (markdown, docxOptions) => markdownToDocx(markdown, docxOptions)
        },
        programs: {
            available(name) {
                if (manifest.programs?.some((p) => p.name === name) !== true) {
                    return Promise.reject(undeclared(`program ${String(name)}`));
                }
                return Promise.resolve(options.programs?.missing?.includes(name) === true
                    ? { found: false }
                    : { found: true, path: `/usr/bin/${name}`, version: `${name} version 1.0` });
            },
            run(name, args, runOptions) {
                if (manifest.programs?.some((p) => p.name === name) !== true) {
                    return Promise.reject(undeclared(`program ${String(name)}`));
                }
                if (options.programs?.missing?.includes(name) === true) {
                    return Promise.reject(veneerError('program/not-found', `${name} is not installed on this Mac.`, manifest.id));
                }
                if (options.programs?.failure !== undefined) {
                    return Promise.reject(veneerError(options.programs.failure, 'Program failed', manifest.id));
                }
                programRuns.push({ name, args: [...args], options: runOptions });
                if (options.programs?.run !== undefined) {
                    return Promise.resolve(options.programs.run(name, [...args], runOptions));
                }
                return Promise.resolve(programResults.shift() ?? { code: 0, stdout: '', stderr: '' });
            }
        },
        plugins: {
            list() {
                return Promise.resolve([manifest, ...(options.installedPlugins ?? [])].map((m) => ({
                    id: m.id,
                    name: m.name,
                    version: m.version,
                    description: m.description ?? '',
                    kind: m.main === undefined ? 'theme' : 'plugin',
                    tier: 'installed',
                    enabled: true,
                    contributions: Object.fromEntries(Object.entries(m.contributes)
                        .filter(([, value]) => Array.isArray(value) && value.length > 0)
                        .map(([kind, value]) => [kind, value.length]))
                })));
            },
            manifest(id) {
                const found = [manifest, ...(options.installedPlugins ?? [])].find((m) => m.id === id);
                return found === undefined
                    ? Promise.reject(veneerError(PLUGIN_ERROR.unknownPlugin, `No plugin ${id}`, manifest.id))
                    : Promise.resolve(JSON.parse(JSON.stringify(found)));
            }
        },
        ai: {
            enabled: () => options.aiFeatures !== false,
            // The fake's switch is fixed for the run; nothing changes it.
            onChanged: () => ({ dispose: () => undefined }),
            describeModelTool(id, detail) {
                if (!declaredModelTools.has(id)) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, `${id} is not declared in the manifest`, manifest.id);
                }
                modelToolDetails.set(id, String(detail).replace(/\s+/g, ' ').trim().slice(0, 120));
            },
            onPromptContext(handler) {
                if (manifest.contributes.promptContext === undefined) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, 'promptContext is not declared in the manifest', manifest.id);
                }
                promptContextHandler = handler;
                return track(() => {
                    if (promptContextHandler === handler)
                        promptContextHandler = null;
                });
            },
            onRewriteMarks(handler) {
                if (manifest.contributes.rewriteMarks === undefined) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, 'rewriteMarks is not declared in the manifest', manifest.id);
                }
                rewriteMarksHandler = handler;
                return track(() => {
                    if (rewriteMarksHandler === handler)
                        rewriteMarksHandler = null;
                });
            },
            onModelTool(id, handler) {
                if (!declaredModelTools.has(id)) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, `${id} is not declared in the manifest`, manifest.id);
                }
                modelToolHandlers.set(id, handler);
                return track(() => modelToolHandlers.delete(id));
            }
        },
        net: {
            async permission(url) {
                const setting = options.netPermission ?? 'allowed';
                let answer;
                if (typeof setting === 'string')
                    answer = setting;
                else {
                    try {
                        const parsed = new URL(url);
                        answer = setting[parsed.host] ?? setting[parsed.hostname] ?? 'allowed';
                    }
                    catch {
                        return 'blocked';
                    }
                }
                return answer === 'unresolved' || answer === 'offline' ? 'blocked' : answer;
            },
            async requestAccess(urls) {
                if (urls.length > MAX_NET_ACCESS_URLS) {
                    throw veneerError('net/invalid', `Ask about at most ${MAX_NET_ACCESS_URLS} addresses at a time.`, manifest.id);
                }
                const setting = options.netPermission ?? 'allowed';
                return urls.map((url) => {
                    let answer;
                    if (typeof setting === 'string')
                        answer = setting;
                    else {
                        try {
                            const parsed = new URL(url);
                            answer = setting[parsed.host] ?? setting[parsed.hostname] ?? 'allowed';
                        }
                        catch {
                            return 'blocked';
                        }
                    }
                    // The fake has no writer to ask: an undecided address (`ask`) is allowed.
                    return answer === 'ask' ? 'allowed' : answer;
                });
            },
            async fetch(request, signal) {
                if (signal?.aborted === true) {
                    throw veneerError('canceled', 'The request was canceled.', manifest.id);
                }
                checkSealed(request);
                const replies = options.netReplies ?? [];
                if (replies.length === 0) {
                    throw veneerError('offline', 'The site could not be reached.', manifest.id);
                }
                // A `token` entry (0.83.0) is recorded with its header set to a recognisable fake, so a
                // plugin test can assert the header without signing: `Ghost fake-token-<secret name>`.
                const tokens = Object.entries(request.secretHeaders ?? {}).filter(([, use]) => use.token !== undefined);
                netRequests.push(tokens.length === 0
                    ? request
                    : {
                        ...request,
                        headers: {
                            ...request.headers,
                            ...Object.fromEntries(tokens.map(([header, use]) => [
                                header,
                                `${use.prefix ?? ''}fake-token-${use.secret}`
                            ]))
                        }
                    });
                const reply = replies[Math.min(netCalls, replies.length - 1)];
                netCalls += 1;
                const part = typeof reply === 'string' ? { text: reply } : reply;
                const status = part.status ?? 200;
                return {
                    status,
                    ok: status >= 200 && status < 300,
                    headers: part.headers ?? {},
                    text: part.text ?? '',
                    ...(part.data === undefined ? {} : { data: part.data }),
                    truncated: part.truncated ?? false,
                    url: part.url ?? request.url,
                    redirected: part.redirected ?? false
                };
            }
        },
        context: {
            provide(id, provider) {
                if (!declaredContext.has(id))
                    throw undeclared(id);
                contextProviders.set(id, provider);
                return track(() => {
                    if (contextProviders.get(id) === provider)
                        contextProviders.delete(id);
                });
            },
            async files(id, request) {
                if (!declaredContext.has(id))
                    throw undeclared(id);
                const all = contextFileSets.get(id) ?? [];
                const declaredNames = declaredContext.get(id) ?? [];
                const wanted = Array.isArray(request.names)
                    ? declaredNames.filter((n) => request.names?.includes(n))
                    : declaredNames;
                const matches = (path, folder) => {
                    const rel = folder === '' ? path : path.slice(folder.length + 1);
                    return wanted.some((w) => w.endsWith('/*.md')
                        ? rel.startsWith(w.slice(0, -4)) &&
                            rel.endsWith('.md') &&
                            !rel.slice(w.length - 4).includes('/')
                        : rel === w);
                };
                const parts = request.path.split('/').slice(0, -1);
                const chain = [];
                if (request.scope === 'project') {
                    return all.filter((f) => matches(f.path, f.folder)).slice(0, 50);
                }
                for (let n = parts.length; n >= 0; n--)
                    chain.push(parts.slice(0, n).join('/'));
                return chain.flatMap((folder) => all.filter((f) => f.folder === folder && matches(f.path, f.folder)));
            }
        },
        sources: {
            async pickFolder(_label, pickOptions) {
                sourceGate();
                const project = pickOptions?.scope === 'project';
                if (project && options.projectOpen === false) {
                    throw veneerError(SOURCES_ERROR.noProject, 'Open a project first to add a folder to it.', manifest.id);
                }
                const next = (options.sourceFolders ?? [])[sourcePicks];
                if (next === undefined)
                    return null;
                sourcePicks += 1;
                const folder = {
                    id: `src-${sourcePicks}`,
                    name: next.name,
                    markers: next.markers ?? [],
                    scope: project ? 'project' : 'user',
                    allowed: true
                };
                grantedSources.push(folder);
                return { ...folder };
            },
            async folders() {
                sourceGate();
                return [
                    ...grantedSources.map((f) => ({ ...f })),
                    ...projectFolders.map((f) => ({
                        id: f.id,
                        name: f.name,
                        markers: f.markers,
                        scope: f.scope,
                        allowed: f.allowed
                    }))
                ];
            },
            async remove(id) {
                sourceGate();
                const at = grantedSources.findIndex((f) => f.id === id);
                if (at !== -1)
                    grantedSources.splice(at, 1);
                const listed = projectFolders.findIndex((f) => f.id === id);
                if (listed !== -1)
                    projectFolders.splice(listed, 1);
            },
            async allow(id) {
                sourceGate();
                const listed = projectFolders.find((f) => f.id === id);
                if (listed === undefined || listed.allowed)
                    return false;
                const answers = options.allowAnswers ?? [true];
                const answer = answers[Math.min(allowAsks, answers.length - 1)] ?? true;
                allowAsks += 1;
                if (answer)
                    listed.allowed = true;
                return answer;
            },
            async list(id, dir = '', listOptions) {
                const files = sourceFiles(id);
                const times = sourceTimes(id);
                const all = listOptions?.files === 'all';
                const clean = sourcePath(dir);
                const prefix = clean === '' ? '' : `${clean}/`;
                const seen = new Map();
                for (const path of Object.keys(files)) {
                    if (!path.startsWith(prefix))
                        continue;
                    const rest = path.slice(prefix.length);
                    const slash = rest.indexOf('/');
                    if (slash === -1) {
                        if (all || /\.(md|markdown|txt)$/i.test(rest))
                            seen.set(rest, 'file');
                    }
                    else
                        seen.set(rest.slice(0, slash), 'folder');
                }
                return [...seen]
                    .map(([name, kind]) => ({
                    name,
                    path: prefix + name,
                    kind,
                    modified: times[prefix + name] ?? 0,
                    ...(kind === 'file' ? { size: (files[prefix + name] ?? '').length } : {})
                }))
                    .sort((a, b) => a.kind === b.kind ? a.name.localeCompare(b.name) : a.kind === 'folder' ? -1 : 1);
            },
            async stat(id, path) {
                const files = sourceFiles(id);
                const clean = sourcePath(path);
                const times = sourceTimes(id);
                if (files[clean] !== undefined) {
                    return { kind: 'file', size: files[clean].length, modified: times[clean] ?? 0 };
                }
                if (Object.keys(files).some((f) => f.startsWith(`${clean}/`))) {
                    return { kind: 'folder', size: 0, modified: times[clean] ?? 0 };
                }
                throw veneerError(SOURCES_ERROR.notFound, 'That is not in the folder.', manifest.id);
            },
            async read(id, path) {
                const files = sourceFiles(id);
                const text = files[sourcePath(path)];
                if (text === undefined) {
                    throw veneerError(SOURCES_ERROR.notFound, 'That is not in the folder.', manifest.id);
                }
                return text;
            },
            async search(id, query, searchOptions, signal) {
                if (signal?.aborted === true) {
                    throw veneerError('canceled', 'The search was canceled.', manifest.id);
                }
                const files = sourceFiles(id);
                const cap = Math.min(searchOptions?.limit ?? MAX_SOURCE_HITS, MAX_SOURCE_HITS);
                const hits = [];
                for (const [path, text] of Object.entries(files)) {
                    if (!path.endsWith('.md') || hits.length >= cap)
                        continue;
                    const found = findInText(text, query, 1)[0];
                    if (found === undefined)
                        continue;
                    const heading = /^#\s+(.+)$/m.exec(text)?.[1];
                    hits.push({
                        path,
                        title: heading ?? (path.split('/').pop() ?? path).replace(/\.md$/, ''),
                        line: found.line,
                        snippet: found.snippet
                    });
                }
                return hits;
            }
        },
        oauth: {
            async signIn(name, signInOptions) {
                const svc = oauthService(String(name));
                if (oauthState.get(svc.name) === 'needs-client' || signInOptions?.newClient === true) {
                    // The kernel's client prompt: the writer may cancel it.
                    if (options.oauthSignIn?.[svc.name] === false)
                        return false;
                    oauthState.set(svc.name, 'signed-out');
                }
                if (options.oauthSignIn?.[svc.name] === false)
                    return false;
                oauthState.set(svc.name, 'signed-in');
                return true;
            },
            async status(name) {
                return oauthState.get(oauthService(String(name)).name) ?? 'needs-client';
            },
            async signOut(name) {
                const svc = oauthService(String(name));
                if (oauthState.get(svc.name) === 'signed-in')
                    oauthState.set(svc.name, 'signed-out');
            }
        },
        secrets: {
            async get(name) {
                if (sealedSecret(secretName(name)) !== undefined) {
                    throw veneerError(STORAGE_ERROR.sealed, 'That key can be used but not read.', manifest.id);
                }
                return secrets.get(secretName(name)) ?? null;
            },
            async set(name, value) {
                if (typeof value !== 'string' || value.length > 8192) {
                    throw veneerError(STORAGE_ERROR.badSecret, 'That secret is not valid.', manifest.id);
                }
                if (sealedSecret(secretName(name)) !== undefined) {
                    throw veneerError(STORAGE_ERROR.sealed, 'That key is stored by the writer.', manifest.id);
                }
                secrets.set(secretName(name), value);
            },
            async has(name) {
                return secrets.has(secretName(name));
            },
            async prompt(name) {
                if (sealedSecret(secretName(name)) === undefined) {
                    throw veneerError(STORAGE_ERROR.badSecret, 'That key is not sealed.', manifest.id);
                }
                const typed = options.secretPrompts?.[name];
                if (typed === undefined || typed === null)
                    return false;
                if (sealedSecret(secretName(name))?.writerHost === true) {
                    let site;
                    try {
                        site = new URL(options.secretSites?.[name] ?? '');
                    }
                    catch {
                        return false;
                    }
                    if (site.protocol !== 'https:')
                        return false;
                    secretSiteHosts.set(name, site.hostname.toLowerCase());
                }
                secrets.set(name, typed);
                return true;
            },
            async host(name) {
                const secret = sealedSecret(secretName(name));
                if (secret?.writerHost !== true || !secrets.has(secret.name))
                    return null;
                return secretSiteHosts.get(secret.name) ?? null;
            },
            async delete(name) {
                secrets.delete(secretName(name));
                secretSiteHosts.delete(secretName(name));
            }
        },
        notify(notice) {
            const message = typeof notice?.message === 'string' ? notice.message.trim() : '';
            const bad = (why) => veneerError(PLUGIN_ERROR.badNotice, `A notice ${why}.`, manifest.id);
            if (message === '' || message.length > MAX_NOTICE_MESSAGE || /[\r\n]/.test(message)) {
                throw bad('needs one plain sentence on one line');
            }
            const action = notice.action;
            if (action !== undefined) {
                if (typeof action.label !== 'string' ||
                    action.label.trim() === '' ||
                    action.label.trim().length > MAX_NOTICE_ACTION_LABEL) {
                    throw bad('needs a short action label');
                }
                if (!declaredSurfaces.has(action.surface)) {
                    throw veneerError(PLUGIN_ERROR.undeclaredContribution, `${String(action.surface)} is not declared in the manifest`, manifest.id);
                }
            }
            const now = Date.now();
            noticeTimes = noticeTimes.filter((t) => now - t < 60_000);
            if (noticeTimes.length >= NOTICE_LIMIT_PER_MINUTE)
                return;
            noticeTimes.push(now);
            notices.push(action === undefined
                ? { message }
                : { message, action: { label: action.label.trim(), surface: action.surface } });
        },
        projectData: {
            async read(key) {
                projectDataKey(key);
                projectDataProject();
                const text = projectData.get(key);
                return text === undefined ? null : JSON.parse(text);
            },
            async write(key, value) {
                projectDataKey(key);
                projectDataProject();
                const json = JSON.stringify(value);
                if (json === undefined) {
                    throw veneerError(PROJECT_DATA_ERROR.tooLarge, 'That value cannot be saved as JSON.');
                }
                const text = `${JSON.stringify(value, null, 2)}\n`;
                let total = text.length;
                for (const [other, held] of projectData)
                    if (other !== key)
                        total += held.length;
                if (text.length > MAX_PROJECT_DATA_KEY_BYTES || total > MAX_PROJECT_DATA_PLUGIN_BYTES) {
                    throw veneerError(PROJECT_DATA_ERROR.tooLarge, 'That is too much data to keep.');
                }
                projectData.set(key, text);
            },
            async delete(key) {
                projectDataKey(key);
                projectDataProject();
                projectData.delete(key);
            },
            async keys() {
                projectDataProject();
                return [...projectData.keys()].sort();
            }
        },
        projectFolder: {
            async read(path) {
                folderReady(path);
                folderFile(path);
                const text = projectFolder.get(path);
                if (text === undefined)
                    return null;
                return path.endsWith('.md') ? text : JSON.parse(text);
            },
            async write(path, value) {
                folderReady(path);
                folderFile(path);
                if (path.endsWith('.md') && typeof value !== 'string') {
                    throw veneerError(PROJECT_FOLDER_ERROR.badPath, 'That project folder path is not valid.');
                }
                const text = path.endsWith('.md')
                    ? value
                    : `${JSON.stringify(value, null, 2)}\n`;
                let total = text.length;
                for (const [other, held] of projectFolder)
                    if (other !== path)
                        total += held.length;
                if (text.length > MAX_PROJECT_FOLDER_FILE_BYTES || total > MAX_PROJECT_FOLDER_TOTAL_BYTES) {
                    throw veneerError(PROJECT_FOLDER_ERROR.tooLarge, 'That is too much data to keep.');
                }
                projectFolder.set(path, text);
            },
            async delete(path) {
                folderReady(path);
                folderFile(path);
                projectFolder.delete(path);
            },
            async move(from, to) {
                folderReady(from, to);
                const fileLike = (p) => p.endsWith('.json') || p.endsWith('.md');
                if (fileLike(from) !== fileLike(to) ||
                    (fileLike(from) && !from.endsWith(to.slice(to.lastIndexOf('.'))))) {
                    throw veneerError(PROJECT_FOLDER_ERROR.badPath, 'That project folder path is not valid.');
                }
                if (fileLike(from)) {
                    const text = projectFolder.get(from);
                    if (text === undefined)
                        return false;
                    if (projectFolder.has(to)) {
                        throw veneerError(PROJECT_FOLDER_ERROR.failed, 'Something is already at the new path.');
                    }
                    projectFolder.delete(from);
                    projectFolder.set(to, text);
                    return true;
                }
                const moving = [...projectFolder.keys()].filter((key) => key.startsWith(`${from}/`));
                if (moving.length === 0)
                    return false;
                if ([...projectFolder.keys()].some((key) => key.startsWith(`${to}/`))) {
                    throw veneerError(PROJECT_FOLDER_ERROR.failed, 'Something is already at the new path.');
                }
                for (const key of moving) {
                    const text = projectFolder.get(key);
                    projectFolder.delete(key);
                    projectFolder.set(`${to}/${key.slice(from.length + 1)}`, text);
                }
                return true;
            },
            async list(prefix = '') {
                folderReady();
                return [...projectFolder.keys()].filter((key) => key.startsWith(prefix)).sort();
            }
        },
        snapshots: {
            async list(path) {
                return [...(snapshots.get(snapshotPath(path)) ?? [])]
                    .sort((a, b) => b.at - a.at)
                    .map(({ id, at }) => ({ id, at }));
            },
            async read(path, id) {
                const found = (snapshots.get(snapshotPath(path)) ?? []).find((c) => c.id === id);
                if (found === undefined) {
                    throw veneerError(VAULT_ERROR.badSnapshot, 'That is not a copy of this file', manifest.id);
                }
                return found.text;
            }
        },
        voiceEdits: {
            async count(voiceId, since) {
                const id = voiceEditsReady(voiceId, since);
                return (voiceEdits.get(id) ?? []).filter((e) => since === undefined || e.at > since).length;
            },
            async list(voiceId, options) {
                const id = voiceEditsReady(voiceId, options?.since);
                const limit = options?.limit;
                if (limit !== undefined && (!Number.isInteger(limit) || limit < 1)) {
                    throw veneerError(VOICE_EDITS_ERROR.invalid, 'limit must be a whole number above 0.', manifest.id);
                }
                const since = options?.since;
                return (voiceEdits.get(id) ?? [])
                    .filter((e) => since === undefined || e.at > since)
                    .sort((a, b) => b.at - a.at)
                    .slice(0, Math.min(limit ?? MAX_VOICE_EDITS_LIST, MAX_VOICE_EDITS_LIST))
                    .map((e) => ({ ...e }));
            }
        },
        reports: {
            async save(docPath, report) {
                reportsReady();
                if (typeof docPath !== 'string' || docPath === '' || docPath.split('/').includes('..')) {
                    throw veneerError(REPORTS_ERROR.invalid, 'That document path is not valid.', manifest.id);
                }
                if (typeof report?.title !== 'string' || report.title.trim() === '') {
                    throw veneerError(REPORTS_ERROR.invalid, 'A report needs a title.', manifest.id);
                }
                const text = JSON.stringify(report.data === undefined ? null : report.data);
                if (text === undefined || text.length > MAX_REPORT_BYTES) {
                    throw veneerError(text === undefined ? REPORTS_ERROR.invalid : REPORTS_ERROR.tooBig, 'That report cannot be saved.', manifest.id);
                }
                reportCount += 1;
                const at = new Date(Date.UTC(2026, 0, 1, 0, 0, 0, reportCount));
                const id = `${at.toISOString().replace(/[-:.]/g, '').replace('Z', '')}Z-${reportCount
                    .toString(16)
                    .padStart(6, '0')}`;
                const saved = {
                    id,
                    createdAt: at.toISOString(),
                    docPath,
                    title: report.title.trim(),
                    ...(report.summary === undefined ? {} : { summary: report.summary }),
                    ...(report.docHash === undefined ? {} : { docHash: report.docHash }),
                    bytes: text.length,
                    data: JSON.parse(text)
                };
                reports.set(id, saved);
                reportsChanged(docPath);
                return reportEntry(saved);
            },
            async list(docPath) {
                reportsReady();
                const mine = [...reports.values()].filter((r) => r.docPath === docPath);
                mine.sort((a, b) => (a.id < b.id ? 1 : -1));
                let totalBytes = 0;
                for (const r of reports.values())
                    totalBytes += r.bytes;
                return { entries: mine.map(reportEntry), totalBytes };
            },
            async read(id) {
                reportsReady();
                const found = reports.get(id);
                if (found === undefined) {
                    throw veneerError(REPORTS_ERROR.notFound, 'No saved report has that id.', manifest.id);
                }
                return structuredClone(found);
            },
            async remove(id) {
                reportsReady();
                const found = reports.get(id);
                if (found === undefined)
                    return;
                reports.delete(id);
                reportsChanged(found.docPath);
            },
            async removeOlder(docPath, keep) {
                reportsReady();
                if (!Number.isInteger(keep) || keep < 0) {
                    throw veneerError(REPORTS_ERROR.invalid, 'Keep a whole number, 0 or more.', manifest.id);
                }
                const ids = [...reports.values()]
                    .filter((r) => r.docPath === docPath)
                    .map((r) => r.id)
                    .sort()
                    .reverse()
                    .slice(keep);
                for (const id of ids)
                    reports.delete(id);
                if (ids.length > 0)
                    reportsChanged(docPath);
                return ids.length;
            },
            async listOrphans() {
                reportsReady();
                return [];
            },
            onChanged(listener) {
                reportsReady();
                reportListeners.add(listener);
                return track(() => reportListeners.delete(listener));
            }
        },
        history: {
            async isRepository() {
                historyRoot();
                return history.repository;
            },
            async init() {
                historyRoot();
                if (history.repository)
                    return false;
                history.repository = true;
                return true;
            },
            async save(message) {
                historyRepo();
                const summary = typeof message === 'string' ? message.trim() : '';
                if (summary === '') {
                    throw veneerError(HISTORY_ERROR.invalid, 'A save point needs a message.', manifest.id);
                }
                const head = headCommit();
                const snapshot = currentFiles();
                if (head !== undefined && sameFiles(head.files, snapshot))
                    return null;
                return addCommit(summary, head === undefined ? [] : [head.id], snapshot, history.current);
            },
            async log(logOptions = {}) {
                historyRepo();
                let tip = headCommit();
                if (logOptions.branch !== undefined) {
                    if (!history.branches.has(logOptions.branch)) {
                        throw veneerError(HISTORY_ERROR.notFound, 'There is no branch with that name.', manifest.id);
                    }
                    tip = commitById(history.branches.get(logOptions.branch) ?? null);
                }
                const limit = Math.min(Math.max(1, Math.floor(logOptions.limit ?? 100)), MAX_HISTORY_LOG);
                const out = [];
                for (let c = tip; c !== undefined && out.length < limit; c = commitById(c.parents[0] ?? null)) {
                    const path = logOptions.path;
                    const parent = commitById(c.parents[0] ?? null);
                    if (path !== undefined && c.files[path] === parent?.files[path])
                        continue;
                    out.push(plainCommit(c));
                }
                return out;
            },
            async show(commit, path) {
                historyRepo();
                const found = commit.length >= 4
                    ? history.commits.filter((c) => c.id.startsWith(commit.toLowerCase()))
                    : [];
                const text = found.length === 1 ? found[0].files[path] : undefined;
                if (text === undefined) {
                    throw veneerError(HISTORY_ERROR.notFound, "That save point or file isn't there.", manifest.id);
                }
                return text;
            },
            async branches() {
                historyRepo();
                return [...history.branches.keys()].sort().map((name) => ({
                    name,
                    current: name === history.current,
                    commit: history.branches.get(name) ?? null
                }));
            },
            async createBranch(name) {
                historyRepo();
                const head = headCommit();
                if (head === undefined) {
                    throw veneerError(HISTORY_ERROR.invalid, 'Make a first save point before a branch.', manifest.id);
                }
                if (history.branches.has(name)) {
                    throw veneerError(HISTORY_ERROR.exists, 'A branch with that name already exists.', manifest.id);
                }
                history.branches.set(name, head.id);
            },
            async switchTo(name) {
                historyRepo();
                requireFakeBranch(name);
                if (name === history.current)
                    return;
                requireFakeClean('switching');
                history.current = name;
                loadFiles(headCommit()?.files ?? {});
                await emitEvent({ type: 'history:switched', branch: name });
            },
            async merge(name) {
                historyRepo();
                requireFakeBranch(name);
                const ours = headCommit();
                const theirs = commitById(history.branches.get(name) ?? null);
                if (ours === undefined || theirs === undefined || name === history.current) {
                    throw veneerError(HISTORY_ERROR.invalid, 'There is nothing to merge.', manifest.id);
                }
                requireFakeClean('merging');
                if (ancestors(ours.id).has(theirs.id))
                    return null;
                if (ancestors(theirs.id).has(ours.id)) {
                    history.branches.set(history.current, theirs.id);
                    loadFiles(theirs.files);
                    return plainCommit(theirs);
                }
                // Three-way, by whole file: a file changed on both sides since the base conflicts.
                const base = [...ancestors(ours.id)]
                    .map(commitById)
                    .find((c) => c !== undefined && ancestors(theirs.id).has(c.id));
                const merged = {};
                const conflicts = [];
                const paths = new Set([...Object.keys(ours.files), ...Object.keys(theirs.files)]);
                for (const path of paths) {
                    const b = base?.files[path];
                    const o = ours.files[path];
                    const t = theirs.files[path];
                    const pick = o === t || t === b ? o : o === b ? t : undefined;
                    if (pick === undefined && o !== t)
                        conflicts.push(path);
                    else if (pick !== undefined)
                        merged[path] = pick;
                }
                if (conflicts.length > 0) {
                    throw veneerError(HISTORY_ERROR.conflict, `Merging ${name} conflicts in ${conflicts.join(', ')}; nothing changed.`, manifest.id);
                }
                const commit = addCommit(`Merge ${name} into ${history.current}`, [ours.id, theirs.id], merged, history.current);
                loadFiles(merged);
                return commit;
            },
            async tags() {
                historyRepo();
                return [...history.tags.entries()]
                    .sort(([a], [b]) => (a < b ? -1 : 1))
                    .map(([name, t]) => ({ name, ...t }));
            },
            async createTag(name, commit, message) {
                historyRepo();
                if (history.tags.has(name)) {
                    throw veneerError(HISTORY_ERROR.exists, 'A tag with that name already exists.', manifest.id);
                }
                const target = commit === undefined ? headCommit() : history.commits.find((c) => c.id.startsWith(commit));
                if (target === undefined) {
                    throw veneerError(HISTORY_ERROR.notFound, 'There is no save point with that ID.', manifest.id);
                }
                history.tags.set(name, { commit: target.id, message: message?.trim() ?? '' });
            },
            async commitOn(branch, message, commitOptions) {
                historyRepo();
                requireFakeBranch(branch);
                if (commitOptions?.allowEmpty !== true ||
                    typeof message !== 'string' ||
                    message.trim() === '') {
                    throw veneerError(HISTORY_ERROR.invalid, 'A commit on another branch needs a message and allowEmpty: true.', manifest.id);
                }
                const tip = commitById(history.branches.get(branch) ?? null);
                return addCommit(message.trim(), tip === undefined ? [] : [tip.id], tip?.files ?? {}, branch);
            },
            async remotes() {
                historyRepo();
                return [...history.remotes.entries()]
                    .sort(([a], [b]) => (a < b ? -1 : 1))
                    .map(([name, url]) => ({ name, url }));
            },
            async setRemote(name, url) {
                historyRepo();
                if (/^ssh:\/\//i.test(url) || /^[\w.-]+@[\w.-]+:/.test(url)) {
                    throw veneerError(HISTORY_ERROR.sshUnsupported, 'Only HTTPS remotes work; this one uses SSH.', manifest.id);
                }
                history.remotes.set(name, url);
            },
            async sync(syncOptions = {}) {
                historyRepo();
                if (!history.remotes.has(syncOptions.remote ?? 'origin')) {
                    throw veneerError(HISTORY_ERROR.notFound, 'There is no remote with that name.', manifest.id);
                }
                requireFakeClean('syncing');
                history.syncs.push({ ...syncOptions });
                return (history.syncResult ?? {
                    fetched: false,
                    merged: 'none',
                    pushed: true,
                    upToDate: false,
                    commit: null
                });
            }
        },
        export: {
            async saveAs(file) {
                if (file.data.byteLength > MAX_NET_BYTES) {
                    throw veneerError(STORAGE_ERROR.tooLarge, 'That file is too large to save.', manifest.id);
                }
                exported.push(file);
                return { saved: true, name: file.suggestedName };
            },
            async exportPdf(request) {
                if (typeof request.html !== 'string' || request.html.length > MAX_PDF_BYTES) {
                    throw veneerError(STORAGE_ERROR.badPdf, 'That PDF is not valid.', manifest.id);
                }
                pdfs.push(request);
                return { saved: true, name: request.suggestedName };
            }
        },
        web: {
            async open(siteId, url) {
                const site = (manifest.contributes.webSites ?? []).find((x) => x.id === siteId);
                if (site === undefined) {
                    throw veneerError(WEB_ERROR.undeclaredSite, 'That site is not one the plugin declares.', manifest.id);
                }
                if (url !== undefined) {
                    let host = '';
                    try {
                        const parsed = new URL(url);
                        host = parsed.protocol === 'https:' ? parsed.hostname.toLowerCase() : '';
                    }
                    catch {
                        host = '';
                    }
                    if (!site.domains.some((d) => host === d || host.endsWith(`.${d}`))) {
                        throw veneerError(WEB_ERROR.undeclaredDomain, 'That address is not on the site the plugin declares.', manifest.id);
                    }
                }
                openedWeb.push(url === undefined ? { siteId } : { siteId, url });
            }
        },
        render: {
            async tableToPng(markdownTable) {
                const lines = String(markdownTable)
                    .split('\n')
                    .filter((l) => l.trim() !== '');
                const divider = lines[1] ?? '';
                if (markdownTable.length > MAX_TABLE_CHARS ||
                    lines.length < 2 ||
                    !/^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(divider)) {
                    throw veneerError(RENDER_ERROR.badTable, 'That is not one markdown table.', manifest.id);
                }
                renderedTables.push(markdownTable);
                const cells = (line) => line
                    .trim()
                    .replace(/^\||\|$/g, '')
                    .split('|')
                    .map((c) => c.trim())
                    .join(' | ');
                const image = {
                    // A one-pixel PNG stands in for the picture.
                    png: Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGP4z8DwHwAFAAH/iZk9HQAAAABJRU5ErkJggg==')
                        .split('')
                        .map((c) => c.charCodeAt(0))),
                    width: 1,
                    height: 1,
                    alt: [lines[0] ?? '', ...lines.slice(2)].map(cells).join('. ')
                };
                return image;
            }
        },
        clipboard: {
            async readText() {
                return clipboard.text;
            },
            async write(content) {
                const html = content?.html;
                if (typeof content?.text !== 'string' ||
                    (html !== undefined && typeof html !== 'string') ||
                    content.text.length > MAX_CLIPBOARD_BYTES ||
                    (html !== undefined && html.length > MAX_CLIPBOARD_BYTES)) {
                    throw veneerError(CLIPBOARD_ERROR.invalid, 'The clipboard takes text and HTML.', manifest.id);
                }
                clipboard.text = content.text;
                clipboard.html = html ?? null;
                clipboard.image = null;
            },
            async writePath(path, form) {
                if (path === '' ||
                    path.startsWith('/') ||
                    path.split('/').some((p) => p === '..' || p === '')) {
                    throw veneerError(CLIPBOARD_ERROR.invalid, 'That path is not in the open project.', manifest.id);
                }
                clipboard.text = form === 'project' ? path : `/fake-project/${path}`;
                clipboard.html = null;
                clipboard.image = null;
            },
            async writeImage(path) {
                if (!/\.(png|jpe?g|gif|webp|svg|bmp|avif)$/i.test(path) ||
                    path.startsWith('/') ||
                    path.split('/').includes('..')) {
                    throw veneerError(CLIPBOARD_ERROR.badImage, 'That is not an image in the project.', manifest.id);
                }
                clipboard.text = '';
                clipboard.html = null;
                clipboard.image = path;
            }
        },
        resources: {
            // Text only: the fake never builds DOM from the HTML, so nothing in it can run.
            sanitizeHtml(html) {
                const fragment = document.createDocumentFragment();
                fragment.append(html);
                return fragment;
            },
            // Text only, like `sanitizeHtml`.
            sanitizeSvg(svg) {
                const fragment = document.createDocumentFragment();
                fragment.append(svg);
                return fragment;
            },
            imageSource(src) {
                const s = src.trim();
                if (/^data:image\//i.test(s))
                    return s;
                if (isRelativeSource(s))
                    return `veneer-doc://img?p=${encodeURIComponent(s)}&g=0`;
                if (!isRemoteSource(s) || !remoteAllowed)
                    return null;
                const url = s.startsWith('//') ? `https:${s}` : s;
                return `veneer-remote://img?u=${encodeURIComponent(url)}`;
            },
            onChanged(listener) {
                resourceListeners.add(listener);
                return track(() => resourceListeners.delete(listener));
            },
            reload() {
                reloads += 1;
                for (const listener of [...resourceListeners])
                    listener();
            }
        },
        settings: {
            get: async (id) => settingOf(id),
            onChanged(listener) {
                settingListeners.add(listener);
                return track(() => settingListeners.delete(listener));
            }
        },
        projects: {
            async list() {
                needsProjects();
                return projectSources.map(projectEntry);
            },
            async add() {
                needsProjects();
                const next = picks.shift();
                if (next === undefined)
                    return null;
                const item = { id: `p${nextProject++}`, project: { ...next } };
                projectSources.push(item);
                projectsChanged();
                return projectEntry(item);
            },
            async reports() {
                needsProjects();
                const out = [];
                for (const item of projectSources) {
                    const files = item.project.files ?? {};
                    const docs = Object.entries(files).filter(([path]) => path.endsWith('.md'));
                    const counts = item.project.missing === true
                        ? null
                        : {
                            documents: docs.length,
                            words: docs.reduce((n, [, text]) => n + (text.match(/\S+/g)?.length ?? 0), 0),
                            lastEdited: null,
                            capped: false
                        };
                    const items = [];
                    for (const contribution of manifest.contributes.projectSummaries ?? []) {
                        const types = typeof contribution.projectType === 'string'
                            ? [contribution.projectType]
                            : contribution.projectType;
                        const handler = summaryHandlers.get(contribution.id);
                        const projectType = item.project.type;
                        if (handler === undefined || projectType === undefined || projectType === null)
                            continue;
                        if (!types.includes(projectType) || item.project.missing === true)
                            continue;
                        let summary;
                        try {
                            summary = cleanProjectSummary(await handler(fakeReader(item.project), { today: '2026-01-15' }));
                        }
                        catch {
                            summary = null;
                        }
                        items.push({
                            summaryId: contribution.id,
                            pluginId: manifest.id,
                            pluginName: manifest.name,
                            summary,
                            note: summary === null ? `Couldn't summarize (${manifest.name})` : null
                        });
                    }
                    out.push({ project: projectEntry(item), counts, items });
                }
                return out;
            },
            async addCurrent() {
                needsProjects();
                const item = projectSources.find((p) => p.project.current === true);
                return item === undefined ? null : projectEntry(item);
            },
            async addFromRecent() {
                needsProjects();
                return recents.map((r) => ({ id: r.id, name: r.project.name }));
            },
            async addRecent(candidateId) {
                needsProjects();
                const at = recents.findIndex((r) => r.id === candidateId);
                const found = recents[at];
                if (found === undefined)
                    return null;
                recents.splice(at, 1);
                const item = { id: `p${nextProject++}`, project: { ...found.project } };
                projectSources.push(item);
                projectsChanged();
                return projectEntry(item);
            },
            async remove(id) {
                needsProjects();
                const at = projectSources.findIndex((p) => p.id === id);
                if (at === -1)
                    return;
                projectSources.splice(at, 1);
                projectsChanged();
            },
            async update(id, patch) {
                needsProjects();
                const item = projectSources.find((p) => p.id === id);
                if (item === undefined) {
                    throw veneerError(PROJECTS_ERROR.unknown, 'That project is not in the list.', manifest.id);
                }
                if (patch.group !== undefined) {
                    if (patch.group === null)
                        delete item.project.group;
                    else
                        item.project.group = patch.group;
                }
                if (patch.color !== undefined) {
                    if (patch.color === null)
                        delete item.project.color;
                    else
                        item.project.color = patch.color;
                }
                projectsChanged();
                return projectEntry(item);
            },
            async open(id, openOptions) {
                needsProjects();
                if (!projectSources.some((p) => p.id === id)) {
                    throw veneerError(PROJECTS_ERROR.unknown, 'That project is not in the list.', manifest.id);
                }
                const file = openOptions?.file;
                if (file !== undefined) {
                    const parts = String(file)
                        .replace(/\\/g, '/')
                        .split('/')
                        .filter((p) => p !== '' && p !== '.');
                    if (parts.length === 0 ||
                        String(file).startsWith('/') ||
                        parts.some((p) => p === '..' || p.startsWith('.'))) {
                        throw veneerError(PROJECTS_ERROR.outside, 'That path is not inside the project.', manifest.id);
                    }
                    openedProjectFiles.push({
                        id,
                        file: parts.join('/'),
                        newWindow: openOptions?.newWindow === true
                    });
                }
            },
            async search(ids, query, searchOptions) {
                needsProjects();
                if (!Array.isArray(ids) || ids.length > MAX_PROJECT_SEARCH_IDS) {
                    throw veneerError(PROJECTS_ERROR.badValue, 'Too many projects.', manifest.id);
                }
                const chosen = ids.map((id) => {
                    const item = projectSources.find((p) => p.id === id);
                    if (item === undefined) {
                        throw veneerError(PROJECTS_ERROR.unknown, 'That project is not in the list.', manifest.id);
                    }
                    return item;
                });
                if (String(query).length > MAX_SEARCH_QUERY) {
                    throw veneerError(VAULT_ERROR.outOfScope, 'That search is too long.', manifest.id);
                }
                const asked = searchOptions?.limit;
                const cap = Math.min(typeof asked === 'number' && Number.isFinite(asked) ? Math.floor(asked) : Infinity, MAX_PROJECT_SEARCH_MATCHES);
                const out = [];
                if (query === '' || cap <= 0)
                    return out;
                for (const item of chosen) {
                    if (searchOptions?.signal?.aborted === true) {
                        throw veneerError(PROJECTS_ERROR.canceled, 'The search was stopped.', manifest.id);
                    }
                    if (item.project.missing === true)
                        continue;
                    const paths = Object.keys(item.project.files ?? {})
                        .filter((path) => /\.(md|markdown)$/i.test(path) && !path.split('/').some((p) => p.startsWith('.')))
                        .sort();
                    for (const path of paths) {
                        for (const match of findInText(item.project.files?.[path] ?? '', query, cap)) {
                            if (out.length >= cap)
                                return out;
                            out.push({
                                projectId: item.id,
                                projectName: item.project.name,
                                path,
                                line: match.line,
                                excerpt: match.snippet,
                                marks: match.marks
                            });
                        }
                    }
                }
                return out;
            },
            async reveal(id) {
                needsProjects();
                if (!projectSources.some((p) => p.id === id)) {
                    throw veneerError(PROJECTS_ERROR.unknown, 'That project is not in the list.', manifest.id);
                }
            },
            onChanged(listener) {
                needsProjects();
                projectListeners.add(listener);
                return track(() => projectListeners.delete(listener));
            },
            registerSummary(id, handler) {
                if (!declaredSummaries.has(id)) {
                    throw veneerError(PROJECTS_ERROR.undeclared, `${id} is not a project summary this plugin declares`, manifest.id);
                }
                summaryHandlers.set(id, handler);
                return track(() => {
                    if (summaryHandlers.get(id) === handler)
                        summaryHandlers.delete(id);
                });
            }
        },
        widgets: {
            setView(id, rows) {
                checkWidget(id);
                const clean = cleanWidgetRows(rows);
                if (clean === null) {
                    throw veneerError(WIDGET_ERROR.badView, `${id} got malformed rows`, manifest.id);
                }
                widgetViews.set(id, clean);
            },
            onRefresh(id, handler) {
                checkWidget(id);
                return addHandler(widgetRefreshHandlers, id, handler);
            },
            onAction(id, handler) {
                checkWidget(id);
                return addHandler(widgetActionHandlers, id, handler);
            },
            notify(id, message) {
                checkWidget(id);
                if (typeof message !== 'string' || message.trim() === '' || /[\r\n]/.test(message)) {
                    throw veneerError(PLUGIN_ERROR.badNotice, 'A notice needs one plain sentence.', manifest.id);
                }
                widgetNotices.push({ id, message: message.trim() });
            }
        },
        surfaces: {
            setView(id, view) {
                checkSurface(id);
                const clean = cleanSurfaceView(view);
                if (clean === null) {
                    throw veneerError(PLUGIN_ERROR.badView, `${id} got a malformed view`, manifest.id);
                }
                views.set(id, clean);
            },
            setHeader(id, header) {
                checkSurface(id);
                if (header === null) {
                    headers.delete(id);
                    return;
                }
                const clean = cleanSurfaceHeader(header);
                if (clean === null) {
                    throw veneerError(PLUGIN_ERROR.badView, `${id} got a malformed header`, manifest.id);
                }
                headers.set(id, clean);
            },
            onOpen(id, handler) {
                checkSurface(id);
                return addHandler(openHandlers, id, handler);
            },
            onAction(id, handler) {
                checkSurface(id);
                return addHandler(actionHandlers, id, handler);
            },
            onRefresh(id, handler) {
                checkSurface(id);
                return addHandler(refreshHandlers, id, handler);
            },
            onRowAction(id, handler) {
                // A surface the plugin owns, or one it contributes a row action to (Story 17.1).
                if (!(manifest.contributes.rowActions ?? []).some((a) => a.surface === id)) {
                    checkSurface(id);
                }
                return addHandler(rowActionHandlers, id, handler);
            },
            beginRowAction(id, actionId, rowId) {
                checkSurface(id);
                const surface = manifest.contributes.surfaces?.find((d) => d.id === id);
                if (!(surface?.rowActions ?? []).some((a) => a.id === actionId))
                    throw undeclared(actionId);
                begunRowActions.push({ surfaceId: id, actionId, rowId });
            },
            onInput(id, handler) {
                checkSurface(id);
                return addHandler(inputHandlers, id, handler);
            },
            onReorder(id, handler) {
                checkSurface(id);
                return addHandler(reorderHandlers, id, handler);
            },
            onItemEdit(id, handler) {
                checkSurface(id);
                return addHandler(itemEditHandlers, id, handler);
            },
            onCheck(id, handler) {
                checkSurface(id);
                return addHandler(checkHandlers, id, handler);
            },
            onFormChange(id, handler) {
                checkSurface(id);
                return addHandler(formChangeHandlers, id, handler);
            },
            onFormSubmit(id, handler) {
                checkSurface(id);
                return addHandler(formSubmitHandlers, id, handler);
            },
            onDiffAction(id, handler) {
                checkSurface(id);
                return addHandler(diffActionHandlers, id, handler);
            },
            show(id, options) {
                checkSurface(id);
                shown.push(id);
                shownFocus.push(options?.focus);
            },
            close(id) {
                checkSurface(id);
                closed.push(id);
                abortSurface(id);
            },
            closeSignal(id) {
                checkSurface(id);
                const controller = new AbortController();
                const set = closeControllers.get(id) ?? new Set();
                set.add(controller);
                closeControllers.set(id, set);
                return controller.signal;
            }
        }
    };
    return {
        api,
        history,
        modelRequests,
        menuPlaces(projectType) {
            const out = [];
            for (const { id, title, projectMenu } of manifest.contributes.commands ?? []) {
                const places = Array.isArray(projectMenu) ? projectMenu : projectMenu ? [projectMenu] : [];
                const place = places.find((p) => (typeof p.projectType === 'string' ? [p.projectType] : p.projectType).includes(projectType));
                if (place === undefined)
                    continue;
                const { group, order = 9000, panel = false, label } = place;
                out.push({
                    command: id,
                    title,
                    group,
                    order,
                    panel,
                    ...(label === undefined ? {} : { label })
                });
            }
            return out.sort((a, b) => a.order - b.order || a.command.localeCompare(b.command));
        },
        imageRequests,
        get speechListens() {
            return speechListens;
        },
        speechReads,
        pronunciations,
        said,
        speechReadControls,
        get speechReadStatus() {
            return { ...readStatus };
        },
        endRead() {
            setRead({ ...readStatus, state: 'idle' });
        },
        programRuns,
        fieldSuggestions,
        chatOpened,
        endChatSession: (event) => {
            for (const handler of [...chatEndHandlers])
                handler(event);
        },
        netRequests,
        secrets,
        projectData,
        projectFolder,
        reports,
        voiceEdits,
        snapshots,
        notices,
        promptContext: async (request) => {
            if (promptContextHandler === null)
                return null;
            const answer = await Promise.race([
                Promise.resolve(promptContextHandler(request)),
                new Promise((resolve) => setTimeout(() => resolve(null), PROMPT_CONTEXT_TIMEOUT_MS))
            ]);
            return answer;
        },
        resolveContext: async (id, request) => {
            const provider = contextProviders.get(id);
            if (provider === undefined)
                return null;
            try {
                const answer = await Promise.race([
                    Promise.resolve(provider.resolve(request, new AbortController().signal)),
                    new Promise((resolve) => setTimeout(() => resolve(null), CONTEXT_PROVIDER_TIMEOUT_MS))
                ]);
                return answer;
            }
            catch {
                return null;
            }
        },
        contextChoices: async (id, request) => {
            const provider = contextProviders.get(id);
            return provider?.choices === undefined ? [] : await provider.choices(request);
        },
        setContextFiles: (id, files) => {
            if (!declaredContext.has(id))
                throw undeclared(id);
            contextFileSets.set(id, files);
        },
        rewriteMarks: async (text, original = '') => {
            if (rewriteMarksHandler === null)
                return [];
            const answer = await Promise.race([
                Promise.resolve(rewriteMarksHandler({ text, original })),
                new Promise((resolve) => setTimeout(() => resolve([]), PROMPT_CONTEXT_TIMEOUT_MS))
            ]);
            return (Array.isArray(answer) ? answer : [])
                .map((m) => ({
                from: Math.max(0, Math.min(text.length, Math.floor(m.from))),
                to: Math.max(0, Math.min(text.length, Math.floor(m.to))),
                note: String(m.note).slice(0, MAX_REWRITE_MARK_NOTE)
            }))
                .filter((m) => m.to > m.from)
                .sort((a, b) => a.from - b.from || a.to - b.to);
        },
        projectDataChanged: (key) => emitEvent({ type: 'project-data:changed', key }),
        exported,
        pdfs,
        clipboard,
        gridAnswers,
        askAnswers,
        asked,
        get reloadCount() {
            return reloads;
        },
        revealed,
        revealedEntries,
        openedFolders,
        openedInNewWindow,
        lazyPages,
        sounds,
        get pageLook() {
            return pageLook;
        },
        typing(kind, detail) {
            for (const listener of [...typingListeners])
                listener(kind, { nearLineEnd: false, ...detail });
        },
        commandsRun,
        pickedImages,
        async load() {
            await entry.onload(api);
        },
        async run(commandId, ...args) {
            const handler = handlers.get(commandId);
            if (handler === undefined) {
                throw veneerError(PLUGIN_ERROR.noHandler, `${commandId} has no handler`, manifest.id);
            }
            return await handler(...args);
        },
        emit: emitEvent,
        async switchProject(nextProject, next = {}) {
            files.clear();
            for (const [path, content] of Object.entries(next.files ?? {}))
                files.set(path, content);
            openPath = next.openPath;
            marks.clear();
            textStyles.clear();
            lineNotes.clear();
            statusText = '';
            text = next.openPath === undefined ? null : (next.text ?? null);
            const event = {
                type: 'project:switched',
                name: nextProject.name,
                kind: nextProject.kind ?? 'project'
            };
            project = { name: event.name, kind: event.kind };
            fireChanged();
            await emitEvent(event);
        },
        async unload() {
            try {
                await entry.onunload?.();
            }
            finally {
                for (const d of [...live])
                    d.dispose();
            }
        },
        liveDisposables: () => live.size,
        text: () => text,
        setText(next) {
            text = next;
        },
        changeText(next) {
            text = next;
            fireChanged();
        },
        setSelection(next) {
            selection = { from: next.from, to: next.to, origin: next.origin ?? 'keyboard' };
            const now = currentSelection();
            if (now === null)
                return;
            for (const listener of [...selectionListeners])
                listener(now);
        },
        closeSurface(id) {
            abortSurface(id);
        },
        releaseModel() {
            const waiting = [...modelWaiters];
            modelWaiters.clear();
            for (const release of waiting)
                release();
        },
        edits,
        modes,
        blockRenderers,
        syntaxRenderers,
        syntaxClicks,
        marks,
        textStyles,
        lineNotes,
        get status() {
            return statusText;
        },
        pressKey(key) {
            if (text === null)
                return false;
            for (const handler of [...keyHandlers]) {
                let edit;
                try {
                    edit = checkKeyEdit(handler({ key }), text.length);
                }
                catch {
                    edit = null;
                }
                if (edit === null)
                    continue;
                applyEdit(edit.changes);
                if (edit.caret !== undefined) {
                    const at = Math.min(edit.caret, text.length);
                    selection = { from: at, to: at, origin: 'keyboard' };
                }
                return true;
            }
            return false;
        },
        completion() {
            if (text === null)
                return null;
            const head = selection.to;
            for (const handler of [...completeHandlers]) {
                try {
                    const list = checkCompletionList(handler({ head }), head);
                    if (list !== null)
                        return list;
                }
                catch {
                    // A throwing handler shows nothing.
                }
            }
            return null;
        },
        async markClick(setId, markId) {
            for (const handler of [...(markHandlers.get(setId) ?? [])])
                await handler(markId);
        },
        files,
        setRemoteAllowed(on) {
            remoteAllowed = on;
            for (const listener of [...resourceListeners])
                listener();
        },
        images,
        textReplacements: textReplacementPairs,
        askImageDestination: async (request) => {
            const [handler] = [...imageDestinationHandlers];
            return handler === undefined ? undefined : handler(request);
        },
        attachments,
        setImageFailure(code) {
            imageFailure = code;
        },
        holdImages() {
            let release = () => undefined;
            imageGate = new Promise((resolve) => {
                release = () => {
                    imageGate = null;
                    resolve();
                };
            });
            return release;
        },
        setSetting(id, value) {
            const before = settingOf(id);
            if (value === null)
                settingValues.delete(id);
            else
                settingValues.set(id, value);
            if (settingOf(id) === before)
                return;
            for (const listener of [...settingListeners])
                listener(id);
        },
        views,
        widgetViews,
        widgetNotices,
        async refreshWidget(id, context = { document: null }) {
            checkWidget(id);
            for (const handler of [...(widgetRefreshHandlers.get(id) ?? [])])
                await handler(context);
        },
        async runSummary(id, projectName, today = '2026-01-15') {
            const handler = summaryHandlers.get(id);
            if (handler === undefined) {
                throw veneerError(PROJECTS_ERROR.undeclared, `${id} has no handler`, manifest.id);
            }
            const item = projectSources.find((p) => p.project.name === projectName);
            if (item === undefined) {
                throw veneerError(PROJECTS_ERROR.unknown, 'That project is not in the list.', manifest.id);
            }
            const summary = cleanProjectSummary(await handler(fakeReader(item.project), { today }));
            if (summary === null) {
                throw veneerError(PROJECTS_ERROR.badSummary, `${id} returned malformed data`, manifest.id);
            }
            return summary;
        },
        get projectList() {
            return projectSources.map(projectEntry);
        },
        get projectFileOpens() {
            return openedProjectFiles;
        },
        async widgetAction(id, actionId) {
            checkWidget(id);
            for (const handler of [...(widgetActionHandlers.get(id) ?? [])])
                await handler(actionId);
        },
        headers,
        async openItem(surfaceId, itemId) {
            checkSurface(surfaceId);
            for (const handler of [...(openHandlers.get(surfaceId) ?? [])])
                await handler(itemId);
        },
        async pressAction(surfaceId, actionId) {
            checkSurface(surfaceId);
            for (const handler of [...(actionHandlers.get(surfaceId) ?? [])])
                await handler(actionId);
        },
        async refreshSurface(surfaceId) {
            checkSurface(surfaceId);
            for (const handler of [...(refreshHandlers.get(surfaceId) ?? [])])
                await handler();
        },
        opens,
        folders,
        created,
        renames,
        copies,
        trashed,
        begunRowActions,
        searches,
        searchFolders,
        holdSearches() {
            let release = () => undefined;
            searchGate = new Promise((resolve) => {
                release = () => {
                    searchGate = null;
                    resolve();
                };
            });
            return release;
        },
        selections,
        async input(surfaceId, value) {
            checkSurface(surfaceId);
            for (const handler of [...(inputHandlers.get(surfaceId) ?? [])])
                await handler(value);
        },
        async itemEdit(surfaceId, itemId, value) {
            checkSurface(surfaceId);
            for (const handler of [...(itemEditHandlers.get(surfaceId) ?? [])]) {
                await handler(itemId, 'synopsis', value);
            }
        },
        async check(surfaceId, itemId, checked) {
            checkSurface(surfaceId);
            const view = views.get(surfaceId);
            if (view === undefined || (view.kind !== 'list' && view.kind !== 'tree'))
                return;
            const has = (items) => items.some((i) => (i.id === itemId && typeof i.checked === 'boolean') || has(i.children ?? []));
            if (!has(view.items))
                return;
            for (const handler of [...(checkHandlers.get(surfaceId) ?? [])])
                await handler(itemId, checked);
        },
        async reorder(surfaceId, event) {
            checkSurface(surfaceId);
            for (const handler of [...(reorderHandlers.get(surfaceId) ?? [])])
                await handler(event);
        },
        async formChange(surfaceId, fieldId, value) {
            checkSurface(surfaceId);
            for (const handler of [...(formChangeHandlers.get(surfaceId) ?? [])]) {
                await handler(fieldId, value);
            }
        },
        async formSubmit(surfaceId, values) {
            checkSurface(surfaceId);
            for (const handler of [...(formSubmitHandlers.get(surfaceId) ?? [])])
                await handler(values);
        },
        async diffAction(surfaceId, action, changeId) {
            checkSurface(surfaceId);
            for (const handler of [...(diffActionHandlers.get(surfaceId) ?? [])]) {
                await handler(action, changeId);
            }
        },
        shown,
        shownFocus,
        closed,
        async rowAction(surfaceId, actionId, rowId, value) {
            if (!(manifest.contributes.rowActions ?? []).some((a) => a.surface === surfaceId)) {
                checkSurface(surfaceId);
            }
            let result;
            for (const handler of [...(rowActionHandlers.get(surfaceId) ?? [])]) {
                result = await handler(actionId, rowId, value);
            }
            return result;
        },
        paletteItems,
        modelToolDetails,
        openedExternal,
        openedWeb,
        renderedTables,
        async callModelTool(id, args) {
            if (!declaredModelTools.has(id)) {
                throw veneerError(PLUGIN_ERROR.undeclaredContribution, `${id} is not declared in the manifest`, manifest.id);
            }
            const handler = modelToolHandlers.get(id);
            if (handler === undefined) {
                throw veneerError(PLUGIN_ERROR.noHandler, `${id} has no handler`, manifest.id);
            }
            try {
                return String(await handler(args)).slice(0, MAX_MODEL_TOOL_RESULT);
            }
            catch {
                return 'The tool failed.';
            }
        },
        async runTool(id, input, signal, report) {
            if (!declaredTools.has(id)) {
                throw veneerError(PLUGIN_ERROR.undeclaredContribution, `${id} is not declared in the manifest`, manifest.id);
            }
            const handler = toolHandlers.get(id);
            if (handler === undefined) {
                throw veneerError(PLUGIN_ERROR.noHandler, `${id} has no handler`, manifest.id);
            }
            const result = await handler({ selection: null, ...input }, signal ?? new AbortController().signal, report ?? (() => undefined));
            if (!isToolResult(result)) {
                throw veneerError(PLUGIN_ERROR.badResult, `${id} returned a malformed result`, manifest.id);
            }
            return result;
        },
        async refreshPalette(providerId) {
            checkProvider(providerId);
            for (const handler of [...(paletteRefreshHandlers.get(providerId) ?? [])])
                await handler();
        },
        async runPaletteItem(providerId, itemId) {
            checkProvider(providerId);
            for (const handler of [...(runHandlers.get(providerId) ?? [])])
                await handler(itemId);
        },
        mountEditor(parent) {
            if (hostFactory === null) {
                throw veneerError(PLUGIN_ERROR.noHandler, 'no editor host is registered', manifest.id);
            }
            const host = hostFactory({ parent });
            const first = manifest.contributes.editingModes?.[0]?.id;
            const mode = first === undefined ? undefined : modes.get(first);
            if (mode !== undefined)
                host.setMode(mode);
            return host;
        }
    };
}
