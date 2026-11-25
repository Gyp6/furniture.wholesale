import {
  type IProductRepository,
  PRODUCT_REPOSITORY,
} from '@catalog/domain/contracts/product.contract';
import { Inject, Injectable } from '@nestjs/common';

import type {
  IStockAvailability,
  StockCheck,
  StockRequest,
} from '../contracts/order-ports';

/** "Can I order this?" check for the cart page — read-only, no reservation. */
@Injectable()
export class StockAvailabilityService implements IStockAvailability {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly products: IProductRepository,
  ) {}

  async checkStock(items: StockRequest): Promise<StockCheck[]> {
    const results: StockCheck[] = [];
    for (const item of items) {
      const product = await this.products.findOne(item.productId);
      results.push({
        productId: item.productId,
        title: product?.title ?? 'Unknown product',
        requested: item.quantity,
        available: product?.stock ?? 0,
        sufficient: !!product && product.stock >= item.quantity,
      });
    }
    return results;
  }
}
