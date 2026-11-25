# Interface: SecretContribution

Defined in: [index.ts:6960](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6960)

One `contributes.secrets` entry (Story 44.1, AD-5, AD-11): a key the plugin can use but never
read. `name` follows the `api.secrets` name rule; `label` is what the key field says; `hosts`
are the exact host names (no wildcard, port, or path; one to ten) the key may be sent to.
Example: `{ "name": "service-key", "label": "Service API key", "hosts": ["api.example.com"] }`.

## Properties

### name

> **name**: `string`

Defined in: [index.ts:6961](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6961)

***

### label

> **label**: `string`

Defined in: [index.ts:6962](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6962)

***

### hosts?

> `optional` **hosts?**: `string`[]

Defined in: [index.ts:6964](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6964)

The exact hosts the key may go to. Absent when `writerHost` is true (the writer names it).

***

### writerHost?

> `optional` **writerHost?**: `true`

Defined in: [index.ts:6971](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6971)

0.77.0: the key belongs to the writer's own site, whose address is unknown when the manifest
is written (a self-hosted blog). `hosts` must then be left out: the key prompt asks for the
site address (https only) above the key, main stores it beside the key, and that host is
the key's only host. Read it with `api.secrets.host`.

***

### form?

> `optional` **form?**: `"basic"`

Defined in: [index.ts:6976](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6976)

0.77.0: `'basic'` makes the key prompt ask for a user name and a password in two fields;
main stores them as `user:password`, for `secretHeaders` with `basic: true`.

***

### description?

> `optional` **description?**: `string`

Defined in: [index.ts:6977](https://github.com/eristoddle/veneer/blob/5b2c11759af2cfb743730e3eed6a31f2f17a3bf8/packages/api/src/index.ts#L6977)
