# Interface: OAuthContribution

Defined in: [index.ts:6989](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6989)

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

Defined in: [index.ts:6990](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6990)

***

### label

> **label**: `string`

Defined in: [index.ts:6991](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6991)

***

### authorizeUrl

> **authorizeUrl**: `string`

Defined in: [index.ts:6992](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6992)

***

### tokenUrl

> **tokenUrl**: `string`

Defined in: [index.ts:6993](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6993)

***

### revokeUrl?

> `optional` **revokeUrl?**: `string`

Defined in: [index.ts:6994](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6994)

***

### scopes

> **scopes**: `string`[]

Defined in: [index.ts:6995](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6995)

***

### hosts

> **hosts**: `string`[]

Defined in: [index.ts:6996](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6996)

***

### setupHelp?

> `optional` **setupHelp?**: `string`

Defined in: [index.ts:6997](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6997)
