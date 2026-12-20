# Interface: ReportList

Defined in: [index.ts:7984](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7984)

What `api.reports.list` returns for one document.

## Properties

### entries

> `readonly` **entries**: [`ReportEntry`](ReportEntry.md)[]

Defined in: [index.ts:7986](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7986)

This document's reports, newest first.

***

### totalBytes

> `readonly` **totalBytes**: `number`

Defined in: [index.ts:7988](https://github.com/eristoddle/veneer/blob/a072e0dd7c58654bc287917a1384b79bdaa07cce/packages/api/src/index.ts#L7988)

The bytes all of this plugin's reports take in the project, for a "Reports take 3 MB" line.
