# Interface: VaultRenamedEvent

Defined in: [index.ts:218](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L218)

Emitted after a rename or move finished (FR-10): the file or folder moved, links into it were
rewritten, and every rename participant ran. `kind` is `file` for a document or an image.

## Extends

- [`VeneerEvent`](VeneerEvent.md)
- [`VaultRename`](VaultRename.md)

## Properties

### from

> **from**: `string`

Defined in: [index.ts:199](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L199)

#### Inherited from

[`VaultRename`](VaultRename.md).[`from`](VaultRename.md#from)

***

### to

> **to**: `string`

Defined in: [index.ts:200](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L200)

#### Inherited from

[`VaultRename`](VaultRename.md).[`to`](VaultRename.md#to)

***

### kind

> **kind**: `"file"` \| `"folder"`

Defined in: [index.ts:201](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L201)

#### Inherited from

[`VaultRename`](VaultRename.md).[`kind`](VaultRename.md#kind)

***

### type

> `readonly` **type**: `"vault:renamed"`

Defined in: [index.ts:219](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L219)

#### Overrides

[`VeneerEvent`](VeneerEvent.md).[`type`](VeneerEvent.md#type)
