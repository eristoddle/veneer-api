# Interface: ReportList

Defined in: [index.ts:7708](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7708)

What `api.reports.list` returns for one document.

## Properties

### entries

> `readonly` **entries**: [`ReportEntry`](ReportEntry.md)[]

Defined in: [index.ts:7710](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7710)

This document's reports, newest first.

***

### totalBytes

> `readonly` **totalBytes**: `number`

Defined in: [index.ts:7712](https://github.com/eristoddle/veneer/blob/997044c685bce8033e538c88a9c21d3a5c360643/packages/api/src/index.ts#L7712)

The bytes all of this plugin's reports take in the project, for a "Reports take 3 MB" line.
