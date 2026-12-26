# Interface: OAuthContribution

Defined in: [index.ts:8401](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8401)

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

Defined in: [index.ts:8402](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8402)

***

### label

> **label**: `string`

Defined in: [index.ts:8403](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8403)

***

### authorizeUrl

> **authorizeUrl**: `string`

Defined in: [index.ts:8404](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8404)

***

### tokenUrl

> **tokenUrl**: `string`

Defined in: [index.ts:8405](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8405)

***

### revokeUrl?

> `optional` **revokeUrl?**: `string`

Defined in: [index.ts:8406](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8406)

***

### scopes

> **scopes**: `string`[]

Defined in: [index.ts:8407](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8407)

***

### hosts

> **hosts**: `string`[]

Defined in: [index.ts:8408](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8408)

***

### setupHelp?

> `optional` **setupHelp?**: `string`

Defined in: [index.ts:8409](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8409)
