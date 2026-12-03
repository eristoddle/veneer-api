# Interface: OAuthContribution

Defined in: [index.ts:7448](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7448)

One `contributes.oauth` entry (0.78.0, AD-5, AD-11): a service the writer signs in to through
their system browser with an OAuth 2 desktop flow (a loopback redirect and PKCE), using the
writer's own client. One to three per plugin. `name` follows the `api.secrets` name rule;
`label` is what the writer sees; `authorizeUrl`, `tokenUrl`, and `revokeUrl` are https;
`scopes` is one to ten scope strings; `hosts` is one to ten exact host names the access token
may be sent to (see `NetRequest.secretHeaders`); `setupHelp` is a Help anchor the client prompt
links to for the steps to make a client.

## Properties

### name

> **name**: `string`

Defined in: [index.ts:7449](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7449)

***

### label

> **label**: `string`

Defined in: [index.ts:7450](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7450)

***

### authorizeUrl

> **authorizeUrl**: `string`

Defined in: [index.ts:7451](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7451)

***

### tokenUrl

> **tokenUrl**: `string`

Defined in: [index.ts:7452](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7452)

***

### revokeUrl?

> `optional` **revokeUrl?**: `string`

Defined in: [index.ts:7453](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7453)

***

### scopes

> **scopes**: `string`[]

Defined in: [index.ts:7454](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7454)

***

### hosts

> **hosts**: `string`[]

Defined in: [index.ts:7455](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7455)

***

### setupHelp?

> `optional` **setupHelp?**: `string`

Defined in: [index.ts:7456](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7456)
