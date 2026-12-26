# Interface: ReportList

Defined in: [index.ts:8138](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8138)

What `api.reports.list` returns for one document.

## Properties

### entries

> `readonly` **entries**: [`ReportEntry`](ReportEntry.md)[]

Defined in: [index.ts:8140](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8140)

This document's reports, newest first.

***

### totalBytes

> `readonly` **totalBytes**: `number`

Defined in: [index.ts:8142](https://github.com/eristoddle/veneer/blob/a4c32a80ab2acadd46ca66270edc8dfb726f6442/packages/api/src/index.ts#L8142)

The bytes all of this plugin's reports take in the project, for a "Reports take 3 MB" line.
