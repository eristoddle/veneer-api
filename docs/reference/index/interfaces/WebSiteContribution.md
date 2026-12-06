# Interface: WebSiteContribution

Defined in: [index.ts:8005](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L8005)

One `contributes.webSites` entry (0.82.0, AD-5, AD-6): a website the plugin may open in a window
of its own. `id` is lowercase-hyphen; `name` is what the writer sees; `domains` is one to ten
plain host names (no scheme, port, or path) the window may visit, each with its subdomains;
`start` is the https address the window opens on and must be on one of the domains. The writer
sees the list in the plugin's details. Anything else a page links to opens in the system browser.

## Properties

### id

> **id**: `string`

Defined in: [index.ts:8006](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L8006)

***

### name

> **name**: `string`

Defined in: [index.ts:8007](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L8007)

***

### domains

> **domains**: `string`[]

Defined in: [index.ts:8008](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L8008)

***

### start

> **start**: `string`

Defined in: [index.ts:8009](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L8009)
