import { BaseExporter } from './base-exporter';

export type Cell = string | number;

/** Level 2: rows become cells joined by a separator. */
export abstract class TabularExporter<T> extends BaseExporter<T> {
  abstract columns(): string[];

  abstract cells(row: T): Cell[];

  separator(): string {
    return '\t';
  }

  formatCell(cell: Cell): string {
    return typeof cell === 'number'
      ? this.formatNumber(cell)
      : this.escape(cell);
  }

  totalLabel(): string {
    return 'Total';
  }

  override writeHeader(): void {
    this.write(
      this.columns()
        .map(c => this.escape(c))
        .join(this.separator()),
    );
  }

  override writeRow(row: T): void {
    this.write(
      this.cells(row)
        .map(c => this.formatCell(c))
        .join(this.separator()),
    );
  }

  override mimeType(): string {
    return 'text/tab-separated-values';
  }

  override fileExtension(): string {
    return 'tsv';
  }
}
