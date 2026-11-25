/**
 * Level 1 of the price-list export hierarchy (lab 8, task 3 — Baseline).
 * Template Method: export() calls hooks that subclasses override.
 */
export abstract class BaseExporter<T> {
  protected readonly lines: string[] = [];

  export(rows: readonly T[]): string {
    this.reset();
    this.writeHeader();
    rows.forEach((row, index) => this.writeRow(row, index));
    this.writeFooter(rows);
    return this.bom() + this.lines.join(this.newline());
  }

  reset(): void {
    this.lines.length = 0;
  }

  lineCount(): number {
    return this.lines.length;
  }

  isEmpty(): boolean {
    return this.lines.length === 0;
  }

  newline(): string {
    return '\n';
  }

  bom(): string {
    return '';
  }

  encoding(): string {
    return 'utf-8';
  }

  mimeType(): string {
    return 'text/plain';
  }

  fileExtension(): string {
    return 'txt';
  }

  fileName(base: string): string {
    return `${base}.${this.fileExtension()}`;
  }

  contentDisposition(base: string): string {
    return `attachment; filename="${this.fileName(base)}"`;
  }

  formatNumber(value: number): string {
    return String(value);
  }

  formatDate(value: Date): string {
    return value.toISOString().slice(0, 10);
  }

  escape(value: string): string {
    return value;
  }

  protected write(line: string): void {
    this.lines.push(line);
  }

  writeHeader(): void {}

  abstract writeRow(row: T, index: number): void;

  writeFooter(_rows: readonly T[]): void {}
}
