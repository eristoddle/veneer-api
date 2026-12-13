# Interface: ReportList

Defined in: [index.ts:7706](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L7706)

What `api.reports.list` returns for one document.

## Properties

### entries

> `readonly` **entries**: [`ReportEntry`](ReportEntry.md)[]

Defined in: [index.ts:7708](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L7708)

This document's reports, newest first.

***

### totalBytes

> `readonly` **totalBytes**: `number`

Defined in: [index.ts:7710](https://github.com/eristoddle/veneer/blob/e183e14d786171728b45a6a3b09def772c33593d/packages/api/src/index.ts#L7710)

The bytes all of this plugin's reports take in the project, for a "Reports take 3 MB" line.
