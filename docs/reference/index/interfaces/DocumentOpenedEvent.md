# Interface: DocumentOpenedEvent

Defined in: [index.ts:142](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L142)

Emitted when a document becomes the open one (FR-10): a Finder open, `api.workspace.open`, or
a window loading with a document open. `path` is the API path: project-relative with `/`, or
absolute for a loose file. `api.workspace.current()` already reports it when this arrives.

## Extends

- [`VeneerEvent`](VeneerEvent.md)

## Properties

### type

> `readonly` **type**: `"document:opened"`

Defined in: [index.ts:143](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L143)

#### Overrides

[`VeneerEvent`](VeneerEvent.md).[`type`](VeneerEvent.md#type)

***

### path

> `readonly` **path**: `string`

Defined in: [index.ts:144](https://github.com/eristoddle/veneer/blob/72125ecdcd9ac66e3bcfdd774a2a08feacd436f4/packages/api/src/index.ts#L144)
