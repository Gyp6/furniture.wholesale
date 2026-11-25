import type { PriceListItemResponse } from '../dto/responses';

import type { ITableWriter } from './table-writer';

/**
 * Price list export WITHOUT inheritance: no `extends`, nothing overridden.
 * The former parent class is a private field injected via the constructor,
 * and the exporter only delegates to it (Replace Inheritance with Composition).
 */
export class PriceListCsvExporter {
  constructor(
    private readonly currency: string,
    private readonly table: ITableWriter,
  ) {}

  export(items: readonly PriceListItemResponse[]): string {
    return this.table.render([
      ['SKU', 'Назва', `Ціна, ${this.currency}`, 'Ціна, USD'],
      ...items.map(i => [i.sku, i.title, i.price, i.priceUsd]),
      ['', 'Разом позицій', String(items.length), ''],
    ]);
  }

  mimeType(): string {
    return this.table.mimeType;
  }

  fileName(base: string): string {
    return this.table.fileName(base);
  }
}
