// Lab 8, task 3 — behaviour lock for the price-list CSV export.
// The same expectations must hold for the inheritance version (Baseline),
// and after "Replace Inheritance with Composition" (PASS).
import { describe, expect, it } from 'bun:test';

import { createPriceListCsv } from './index';

const items = [
  {
    id: 'p1',
    sku: 'GYP6-0001',
    title: 'Nordic Chair',
    priceUsd: 120,
    price: 4950,
  },
  {
    id: 'p2',
    sku: 'GYP6-0002',
    title: 'Стіл "Oak"; 160 см',
    priceUsd: 450.5,
    price: 18583.13,
  },
];

describe('price list CSV export', () => {
  const csv = createPriceListCsv('UAH');

  it('Excel/1C format: BOM, ";" separator, CRLF, decimal comma, quoting', () => {
    expect(csv.export(items)).toBe(
      '﻿' +
        [
          'SKU;Назва;Ціна, UAH;Ціна, USD',
          'GYP6-0001;Nordic Chair;4950,00;120,00',
          'GYP6-0002;"Стіл ""Oak""; 160 см";18583,13;450,50',
          ';Разом позицій;2;',
        ].join('\r\n'),
    );
  });

  it('file metadata', () => {
    expect(csv.mimeType()).toBe('text/csv');
    expect(csv.fileName('price-list')).toBe('price-list.csv');
  });

  it('repeated export gives the same document (no state leaks)', () => {
    expect(csv.export(items)).toBe(csv.export(items));
  });
});
