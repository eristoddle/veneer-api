# Interface: ReadView

Defined in: [index.ts:3010](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3010)

A read-only view of markdown (Epic 46.2): sections drawn one after another in the page's
reading type, the way Help is drawn, sanitized. A section's title is a quiet heading; clicking
it, or double-clicking inside the section, reaches `api.surfaces.onOpen` with the section's
`id`, so the plugin can open that file. There is no editing and there are no marks. Best in a
wide modal surface (`side: "modal"`): a chapter, or the whole book, to read straight through.
Up to 500 sections and 3 million characters in all; more is a bad view.

## Example

```ts
api.surfaces.setView('my-plugin:read', {
  kind: 'read',
  sections: [
    { id: 'one.md', title: 'The Crossing', markdown: 'The ferry was *late*.' },
    { id: 'two.md', title: 'The Harbor', markdown: 'Rain on the quay.' }
  ]
})
```

## Properties

### kind

> **kind**: `"read"`

Defined in: [index.ts:3012](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3012)

Best on the page (`side: "page"`) or in a wide modal.

***

### sections

> **sections**: [`ReadSection`](ReadSection.md)[]

Defined in: [index.ts:3013](https://github.com/eristoddle/veneer/blob/594cb223518b60aec271f10300e8de91c83fd8a2/packages/api/src/index.ts#L3013)
