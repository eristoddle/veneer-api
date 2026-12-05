# Variable: STORAGE\_ERROR

> `const` **STORAGE\_ERROR**: `object`

Defined in: [index.ts:7485](https://github.com/eristoddle/veneer/blob/11b302e9d3ac311bbd07d9f227be9b601c8028ef/packages/api/src/index.ts#L7485)

Error codes for `api.secrets` and `api.export` (Story 9.8).

## Type Declaration

### keychain

> `readonly` **keychain**: `"secrets/keychain-unavailable"` = `'secrets/keychain-unavailable'`

The system keychain could not be read or written.

### badSecret

> `readonly` **badSecret**: `"secrets/invalid"` = `'secrets/invalid'`

A name or value `api.secrets` can't hold.

### sealed

> `readonly` **sealed**: `"secrets/sealed"` = `'secrets/sealed'`

`get` or `set` on a sealed secret: only the writer's key prompt stores one, and none is read.

### missing

> `readonly` **missing**: `"secrets/missing"` = `'secrets/missing'`

A `secretHeaders` entry names a secret with no stored value.

### secretHost

> `readonly` **secretHost**: `"net/secret-host"` = `'net/secret-host'`

A `secretHeaders` request's address (or a redirect's) is not one of the secret's `hosts`.

### oauthUnknown

> `readonly` **oauthUnknown**: `"oauth/unknown"` = `'oauth/unknown'`

`api.oauth` named a service the manifest does not declare (0.78.0).

### oauthNeedsClient

> `readonly` **oauthNeedsClient**: `"oauth/needs-client"` = `'oauth/needs-client'`

A sign-in is needed, with no client stored yet (0.78.0).

### oauthSignedOut

> `readonly` **oauthSignedOut**: `"oauth/signed-out"` = `'oauth/signed-out'`

A request used an `oauth` header for a service the writer is not signed in to (0.78.0).

### oauthFailed

> `readonly` **oauthFailed**: `"oauth/failed"` = `'oauth/failed'`

The sign-in failed; the message names the service's error code, never a token (0.78.0).

### tooLarge

> `readonly` **tooLarge**: `"export/too-large"` = `'export/too-large'`

The bytes to save are over `MAX_NET_BYTES`.

### writeFailed

> `readonly` **writeFailed**: `"export/write-failed"` = `'export/write-failed'`

The writer chose a place, but writing the file there failed.

### badPdf

> `readonly` **badPdf**: `"export/bad-pdf"` = `'export/bad-pdf'`

`exportPdf` was given a request it cannot draw (not HTML, a bad font path, or too large).
