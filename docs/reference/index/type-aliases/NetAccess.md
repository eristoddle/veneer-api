# Type Alias: NetAccess

> **NetAccess** = [`NetPermission`](NetPermission.md) \| `"unresolved"` \| `"offline"`

Defined in: [index.ts:7285](https://github.com/eristoddle/veneer/blob/748fbcf87622f29057e0dcd6c1b1a2e6789428bb/packages/api/src/index.ts#L7285)

What `api.net.requestAccess` answers for one address: a `NetPermission`, or `unresolved` (the
address's name leads nowhere) or `offline` (this computer has no connection, so nothing could
be told). Added in 0.73.0.
