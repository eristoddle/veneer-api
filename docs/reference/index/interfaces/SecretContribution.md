# Interface: SecretContribution

Defined in: [index.ts:7419](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7419)

One `contributes.secrets` entry (Story 44.1, AD-5, AD-11): a key the plugin can use but never
read. `name` follows the `api.secrets` name rule; `label` is what the key field says; `hosts`
are the exact host names (no wildcard, port, or path; one to ten) the key may be sent to.
Example: `{ "name": "service-key", "label": "Service API key", "hosts": ["api.example.com"] }`.

## Properties

### name

> **name**: `string`

Defined in: [index.ts:7420](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7420)

***

### label

> **label**: `string`

Defined in: [index.ts:7421](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7421)

***

### hosts?

> `optional` **hosts?**: `string`[]

Defined in: [index.ts:7423](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7423)

The exact hosts the key may go to. Absent when `writerHost` is true (the writer names it).

***

### writerHost?

> `optional` **writerHost?**: `true`

Defined in: [index.ts:7430](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7430)

0.77.0: the key belongs to the writer's own site, whose address is unknown when the manifest
is written (a self-hosted blog). `hosts` must then be left out: the key prompt asks for the
site address (https only) above the key, main stores it beside the key, and that host is
the key's only host. Read it with `api.secrets.host`.

***

### form?

> `optional` **form?**: `"basic"`

Defined in: [index.ts:7435](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7435)

0.77.0: `'basic'` makes the key prompt ask for a user name and a password in two fields;
main stores them as `user:password`, for `secretHeaders` with `basic: true`.

***

### description?

> `optional` **description?**: `string`

Defined in: [index.ts:7436](https://github.com/eristoddle/veneer/blob/baa8a2e4b5a097932bfe6786687715d0a43fb596/packages/api/src/index.ts#L7436)
