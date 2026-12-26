# Interface: SecretContribution

Defined in: [index.ts:8365](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8365)

One `contributes.secrets` entry (Story 44.1, AD-5, AD-11): a key the plugin can use but never
read. `name` follows the `api.secrets` name rule; `label` is what the key field says; `hosts`
are the exact host names (no wildcard, port, or path; one to ten) the key may be sent to.
Example: `{ "name": "service-key", "label": "Service API key", "hosts": ["api.example.com"], "url": "https://example.com/settings/api" }`.

## Properties

### name

> **name**: `string`

Defined in: [index.ts:8366](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8366)

***

### label

> **label**: `string`

Defined in: [index.ts:8367](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8367)

***

### hosts?

> `optional` **hosts?**: `string`[]

Defined in: [index.ts:8369](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8369)

The exact hosts the key may go to. Absent when `writerHost` is true (the writer names it).

***

### writerHost?

> `optional` **writerHost?**: `true`

Defined in: [index.ts:8376](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8376)

0.77.0: the key belongs to the writer's own site, whose address is unknown when the manifest
is written (a self-hosted blog). `hosts` must then be left out: the key prompt asks for the
site address (https only) above the key, main stores it beside the key, and that host is
the key's only host. Read it with `api.secrets.host`.

***

### form?

> `optional` **form?**: `"basic"`

Defined in: [index.ts:8381](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8381)

0.77.0: `'basic'` makes the key prompt ask for a user name and a password in two fields;
main stores them as `user:password`, for `secretHeaders` with `basic: true`.

***

### url?

> `optional` **url?**: `string`

Defined in: [index.ts:8388](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8388)

0.106.0: the page where the writer finds or makes this key. The key prompt draws an Open the
key page button that opens it in the writer's browser. `https` only. For a `writerHost` key,
`{host}` stands for the host of the address the writer typed; the button stays disabled until
that address is valid.

***

### description?

> `optional` **description?**: `string`

Defined in: [index.ts:8389](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8389)
