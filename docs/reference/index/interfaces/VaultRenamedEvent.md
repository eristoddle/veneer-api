# Interface: VaultRenamedEvent

Defined in: index.ts:218

Emitted after a rename or move finished (FR-10): the file or folder moved, links into it were
rewritten, and every rename participant ran. `kind` is `file` for a document or an image.

## Extends

- [`VeneerEvent`](VeneerEvent.md)
- [`VaultRename`](VaultRename.md)

## Properties

### from

> **from**: `string`

Defined in: index.ts:199

#### Inherited from

[`VaultRename`](VaultRename.md).[`from`](VaultRename.md#from)

***

### to

> **to**: `string`

Defined in: index.ts:200

#### Inherited from

[`VaultRename`](VaultRename.md).[`to`](VaultRename.md#to)

***

### kind

> **kind**: `"file"` \| `"folder"`

Defined in: index.ts:201

#### Inherited from

[`VaultRename`](VaultRename.md).[`kind`](VaultRename.md#kind)

***

### type

> `readonly` **type**: `"vault:renamed"`

Defined in: index.ts:219

#### Overrides

[`VeneerEvent`](VeneerEvent.md).[`type`](VeneerEvent.md#type)
