# Interface: WebSiteContribution

Defined in: index.ts:7489

One `contributes.webSites` entry (0.82.0, AD-5, AD-6): a website the plugin may open in a window
of its own. `id` is lowercase-hyphen; `name` is what the writer sees; `domains` is one to ten
plain host names (no scheme, port, or path) the window may visit, each with its subdomains;
`start` is the https address the window opens on and must be on one of the domains. The writer
sees the list in the plugin's details. Anything else a page links to opens in the system browser.

## Properties

### id

> **id**: `string`

Defined in: index.ts:7490

***

### name

> **name**: `string`

Defined in: index.ts:7491

***

### domains

> **domains**: `string`[]

Defined in: index.ts:7492

***

### start

> **start**: `string`

Defined in: index.ts:7493
