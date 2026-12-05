# Type Alias: SecretHeaderUse

> **SecretHeaderUse** = \{ `secret`: `string`; `prefix?`: `string`; `basic?`: `true`; `token?`: `"ghost-admin"`; `oauth?`: `undefined`; \} \| \{ `oauth`: `string`; `secret?`: `undefined`; `prefix?`: `undefined`; `basic?`: `undefined`; `token?`: `undefined`; \}

Defined in: [index.ts:7618](https://github.com/eristoddle/veneer/blob/75479d1b36bff80cdd1dd68c1315b01a0fbc3e2b/packages/api/src/index.ts#L7618)

One `secretHeaders` entry (a stored key, or 0.78.0 a signed-in service): see `NetRequest.secretHeaders`.
