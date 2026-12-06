# Interface: DocumentOpenedEvent

Defined in: [index.ts:142](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L142)

Emitted when a document becomes the open one (FR-10): a Finder open, `api.workspace.open`, or
a window loading with a document open. `path` is the API path: project-relative with `/`, or
absolute for a loose file. `api.workspace.current()` already reports it when this arrives.

## Extends

- [`VeneerEvent`](VeneerEvent.md)

## Properties

### type

> `readonly` **type**: `"document:opened"`

Defined in: [index.ts:143](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L143)

#### Overrides

[`VeneerEvent`](VeneerEvent.md).[`type`](VeneerEvent.md#type)

***

### path

> `readonly` **path**: `string`

Defined in: [index.ts:144](https://github.com/eristoddle/veneer/blob/6576ef8b565d40c811a235fb6fc7e787caa01f35/packages/api/src/index.ts#L144)
