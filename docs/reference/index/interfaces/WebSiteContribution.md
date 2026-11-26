# Interface: WebSiteContribution

Defined in: [index.ts:7177](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L7177)

One `contributes.webSites` entry (0.82.0, AD-5, AD-6): a website the plugin may open in a window
of its own. `id` is lowercase-hyphen; `name` is what the writer sees; `domains` is one to ten
plain host names (no scheme, port, or path) the window may visit, each with its subdomains;
`start` is the https address the window opens on and must be on one of the domains. The writer
sees the list in the plugin's details. Anything else a page links to opens in the system browser.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:7178](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L7178)

***

### name

> **name**: `string`

Defined in: [index.ts:7179](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L7179)

***

### domains

> **domains**: `string`[]

Defined in: [index.ts:7180](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L7180)

***

### start

> **start**: `string`

Defined in: [index.ts:7181](https://github.com/eristoddle/veneer/blob/42e0723fe7fc96eea17b5d4a8f7aa08fc20b99c1/packages/api/src/index.ts#L7181)
