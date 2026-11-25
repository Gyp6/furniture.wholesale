export type Cell = string | number;

/** How a table is written to text: a frozen value, not a class to extend. */
export interface TableFormat {
  readonly separator: string;
  readonly lineBreak: string;
  readonly bom: string;
  readonly mimeType: string;
  readonly extension: string;
  readonly formatNumber: (value: number) => string;
  readonly escape: (value: string) => string;
}

/** CSV for Excel / 1C with the Ukrainian locale: ';', CRLF, UTF-8 BOM, decimal comma, quoted text. */
export const EXCEL_UA_CSV: TableFormat = Object.freeze({
  separator: ';',
  lineBreak: '\r\n',
  bom: '﻿',
  mimeType: 'text/csv',
  extension: 'csv',
  formatNumber: (value: number) => value.toFixed(2).replace('.', ','),
  escape: (value: string) =>
    /[;"\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value,
});
