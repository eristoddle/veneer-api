# Interface: SecretContribution

Defined in: [index.ts:7603](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7603)

One `contributes.secrets` entry (Story 44.1, AD-5, AD-11): a key the plugin can use but never
read. `name` follows the `api.secrets` name rule; `label` is what the key field says; `hosts`
are the exact host names (no wildcard, port, or path; one to ten) the key may be sent to.
Example: `{ "name": "service-key", "label": "Service API key", "hosts": ["api.example.com"] }`.

## Properties

### name

> **name**: `string`

Defined in: [index.ts:7604](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7604)

***

### label

> **label**: `string`

Defined in: [index.ts:7605](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7605)

***

### hosts?

> `optional` **hosts?**: `string`[]

Defined in: [index.ts:7607](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7607)

The exact hosts the key may go to. Absent when `writerHost` is true (the writer names it).

***

### writerHost?

> `optional` **writerHost?**: `true`

Defined in: [index.ts:7614](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7614)

0.77.0: the key belongs to the writer's own site, whose address is unknown when the manifest
is written (a self-hosted blog). `hosts` must then be left out: the key prompt asks for the
site address (https only) above the key, main stores it beside the key, and that host is
the key's only host. Read it with `api.secrets.host`.

***

### form?

> `optional` **form?**: `"basic"`

Defined in: [index.ts:7619](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7619)

0.77.0: `'basic'` makes the key prompt ask for a user name and a password in two fields;
main stores them as `user:password`, for `secretHeaders` with `basic: true`.

***

### description?

> `optional` **description?**: `string`

Defined in: [index.ts:7620](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7620)
