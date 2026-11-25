import { BadRequestException } from '@nestjs/common';

import type { OrderLine } from '../contracts/order-ports';

interface OrderableProduct {
  id: string;
  sku: string;
  title: string;
  status: string;
  stock: number;
  supplierId: string;
}

/** Pure rule: a product can be ordered only if ACTIVE and in stock. Returns [supplierId, line]. */
export function toOrderLine(
  product: OrderableProduct,
  quantity: number,
  priceSnapshot: number,
  bundleName?: string,
): [string, OrderLine] {
  const where = bundleName ? ` in bundle "${bundleName}"` : '';
  if (product.status !== 'ACTIVE') {
    throw new BadRequestException(
      `Product "${product.title}"${where} is not available for ordering (status: ${product.status})`,
    );
  }
  if (product.stock < quantity) {
    throw new BadRequestException(
      `Insufficient stock for "${product.title}"${where}: requested ${quantity}, available ${product.stock}`,
    );
  }
  return [
    product.supplierId,
    {
      productId: product.id,
      quantity,
      priceSnapshot,
      titleSnapshot: product.title,
      skuSnapshot: product.sku,
    },
  ];
}
