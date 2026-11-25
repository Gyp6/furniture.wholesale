import type { Cell, TableFormat } from './table-format';

/** Contract of the helper that turns rows of cells into a document. */
export interface ITableWriter {
  render(rows: ReadonlyArray<readonly Cell[]>): string;
  fileName(base: string): string;
  readonly mimeType: string;
}

/**
 * Former BaseExporter + TabularExporter, now a plain helper with NO hooks to
 * override: the format is data injected through the constructor.
 */
export class TableWriter implements ITableWriter {
  constructor(private readonly format: TableFormat) {}

  get mimeType(): string {
    return this.format.mimeType;
  }

  render(rows: ReadonlyArray<readonly Cell[]>): string {
    const { bom, separator, lineBreak, formatNumber, escape } = this.format;
    const cell = (c: Cell) =>
      typeof c === 'number' ? formatNumber(c) : escape(c);
    return bom + rows.map(row => row.map(cell).join(separator)).join(lineBreak);
  }

  fileName(base: string): string {
    return `${base}.${this.format.extension}`;
  }
}
