import { PriceListCsvExporter } from './price-list-csv.exporter';
import { EXCEL_UA_CSV } from './table-format';
import { TableWriter } from './table-writer';

export * from './price-list-csv.exporter';
export * from './table-format';
export * from './table-writer';

/** Composition root of the export: the helper is injected into the exporter. */
export const createPriceListCsv = (currency: string) =>
  new PriceListCsvExporter(currency, new TableWriter(EXCEL_UA_CSV));
