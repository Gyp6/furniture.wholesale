import { Injectable } from '@nestjs/common';

import { createPriceListCsv } from '../exporters';

import { PriceListService } from './price-list.service';

export interface PriceListFile {
  readonly fileName: string;
  readonly mimeType: string;
  readonly content: string;
  readonly rateSource: string;
  readonly degraded: boolean;
}

/**
 * Lab 10 — price list download for Excel / 1C (BOM, ";", CRLF, decimal comma).
 * Composes the live price list (NBU rate, graceful degradation) with the
 * CSV exporter of lab 8 (composition, no inheritance).
 */
@Injectable()
export class PriceListExportService {
  constructor(private readonly priceListService: PriceListService) {}

  async exportCsv(): Promise<PriceListFile> {
    const list = await this.priceListService.getPriceList();
    const csv = createPriceListCsv(list.currency);
    return {
      fileName: csv.fileName(`price-list-${list.rateDate ?? 'latest'}`),
      mimeType: csv.mimeType(),
      content: csv.export(list.items),
      rateSource: list.rateSource,
      degraded: list.degraded,
    };
  }
}
