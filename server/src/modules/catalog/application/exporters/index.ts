import { CsvPriceListExporter } from './csv-price-list.exporter';

export * from './base-exporter';
export * from './csv-price-list.exporter';
export * from './tabular-exporter';

/** Factory used by callers and tests: hides which design is behind it. */
export const createPriceListCsv = (currency: string) =>
  new CsvPriceListExporter(currency);
