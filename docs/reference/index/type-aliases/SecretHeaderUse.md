# Type Alias: SecretHeaderUse

> **SecretHeaderUse** = \{ `secret`: `string`; `prefix?`: `string`; `basic?`: `true`; `token?`: `"ghost-admin"`; `oauth?`: `undefined`; \} \| \{ `oauth`: `string`; `secret?`: `undefined`; `prefix?`: `undefined`; `basic?`: `undefined`; `token?`: `undefined`; \}

Defined in: [index.ts:7202](https://github.com/eristoddle/veneer/blob/0e7624310b80156da0b3398190bb60529718f2e1/packages/api/src/index.ts#L7202)

One `secretHeaders` entry (a stored key, or 0.78.0 a signed-in service): see `NetRequest.secretHeaders`.
