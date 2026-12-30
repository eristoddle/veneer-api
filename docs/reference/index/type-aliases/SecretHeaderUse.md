# Type Alias: SecretHeaderUse

> **SecretHeaderUse** = \{ `secret`: `string`; `prefix?`: `string`; `basic?`: `true`; `token?`: `"ghost-admin"`; `oauth?`: `undefined`; \} \| \{ `oauth`: `string`; `secret?`: `undefined`; `prefix?`: `undefined`; `basic?`: `undefined`; `token?`: `undefined`; \}

Defined in: [index.ts:8282](https://github.com/eristoddle/veneer/blob/ea375fb6fc8a3b62f734488a5a4a838de56b5d7a/packages/api/src/index.ts#L8282)

One `secretHeaders` entry (a stored key, or 0.78.0 a signed-in service): see `NetRequest.secretHeaders`.
