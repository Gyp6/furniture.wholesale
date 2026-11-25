import type { PriceListItemResponse } from '../dto/responses';

import { type Cell, TabularExporter } from './tabular-exporter';

/**
 * Level 3: price list as CSV for Excel / 1C with the Ukrainian locale:
 * ';' separator, CRLF, UTF-8 BOM, decimal comma, quoted text.
 * Has to override half of what it inherits.
 */
export class CsvPriceListExporter extends TabularExporter<PriceListItemResponse> {
  constructor(private readonly currency: string) {
    super();
  }

  columns(): string[] {
    return ['SKU', 'Назва', `Ціна, ${this.currency}`, 'Ціна, USD'];
  }

  cells(item: PriceListItemResponse): Cell[] {
    return [item.sku, item.title, item.price, item.priceUsd];
  }

  override separator(): string {
    return ';';
  }

  override newline(): string {
    return '\r\n';
  }

  override bom(): string {
    return '﻿';
  }

  override mimeType(): string {
    return 'text/csv';
  }

  override fileExtension(): string {
    return 'csv';
  }

  override formatNumber(value: number): string {
    return value.toFixed(2).replace('.', ',');
  }

  override escape(value: string): string {
    return /[;"\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
  }

  override totalLabel(): string {
    return 'Разом позицій';
  }

  override writeFooter(rows: readonly PriceListItemResponse[]): void {
    this.write(
      ['', this.totalLabel(), String(rows.length), ''].join(this.separator()),
    );
  }
}
