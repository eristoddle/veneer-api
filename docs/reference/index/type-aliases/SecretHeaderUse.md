# Type Alias: SecretHeaderUse

> **SecretHeaderUse** = \{ `secret`: `string`; `prefix?`: `string`; `basic?`: `true`; `token?`: `"ghost-admin"`; `oauth?`: `undefined`; \} \| \{ `oauth`: `string`; `secret?`: `undefined`; `prefix?`: `undefined`; `basic?`: `undefined`; `token?`: `undefined`; \}

Defined in: [index.ts:7032](https://github.com/eristoddle/veneer/blob/70a8e18716dd7e709f48755ee9655073d48a1a29/packages/api/src/index.ts#L7032)

One `secretHeaders` entry (a stored key, or 0.78.0 a signed-in service): see `NetRequest.secretHeaders`.
