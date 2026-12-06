# Type Alias: SecretHeaderUse

> **SecretHeaderUse** = \{ `secret`: `string`; `prefix?`: `string`; `basic?`: `true`; `token?`: `"ghost-admin"`; `oauth?`: `undefined`; \} \| \{ `oauth`: `string`; `secret?`: `undefined`; `prefix?`: `undefined`; `basic?`: `undefined`; `token?`: `undefined`; \}

Defined in: [index.ts:7816](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L7816)

One `secretHeaders` entry (a stored key, or 0.78.0 a signed-in service): see `NetRequest.secretHeaders`.
