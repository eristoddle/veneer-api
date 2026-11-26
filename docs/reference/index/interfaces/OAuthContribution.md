# Interface: OAuthContribution

Defined in: [index.ts:7321](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7321)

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

Defined in: [index.ts:7322](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7322)

***

### label

> **label**: `string`

Defined in: [index.ts:7323](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7323)

***

### authorizeUrl

> **authorizeUrl**: `string`

Defined in: [index.ts:7324](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7324)

***

### tokenUrl

> **tokenUrl**: `string`

Defined in: [index.ts:7325](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7325)

***

### revokeUrl?

> `optional` **revokeUrl?**: `string`

Defined in: [index.ts:7326](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7326)

***

### scopes

> **scopes**: `string`[]

Defined in: [index.ts:7327](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7327)

***

### hosts

> **hosts**: `string`[]

Defined in: [index.ts:7328](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7328)

***

### setupHelp?

> `optional` **setupHelp?**: `string`

Defined in: [index.ts:7329](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7329)
