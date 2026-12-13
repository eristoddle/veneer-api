# Interface: OAuthContribution

Defined in: [index.ts:7971](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7971)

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

Defined in: [index.ts:7972](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7972)

***

### label

> **label**: `string`

Defined in: [index.ts:7973](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7973)

***

### authorizeUrl

> **authorizeUrl**: `string`

Defined in: [index.ts:7974](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7974)

***

### tokenUrl

> **tokenUrl**: `string`

Defined in: [index.ts:7975](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7975)

***

### revokeUrl?

> `optional` **revokeUrl?**: `string`

Defined in: [index.ts:7976](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7976)

***

### scopes

> **scopes**: `string`[]

Defined in: [index.ts:7977](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7977)

***

### hosts

> **hosts**: `string`[]

Defined in: [index.ts:7978](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7978)

***

### setupHelp?

> `optional` **setupHelp?**: `string`

Defined in: [index.ts:7979](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7979)
