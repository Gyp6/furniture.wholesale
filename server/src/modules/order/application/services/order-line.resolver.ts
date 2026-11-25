import {
  type IProductRepository,
  PRODUCT_REPOSITORY,
} from '@catalog/domain/contracts/product.contract';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import {
  BUNDLE_READER,
  type IBundleReader,
  type IOrderLineResolver,
  type ResolvedCart,
} from '../contracts/order-ports';
import type { CreateOrderRequest } from '../dto/requests/create-order.request';

import { toOrderLine } from './order-line.policy';

/** Validates cart items (products and bundles) against the catalog, groups lines by supplier. */
@Injectable()
export class OrderLineResolver implements IOrderLineResolver {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly products: IProductRepository,
    @Inject(BUNDLE_READER)
    private readonly bundles: IBundleReader,
  ) {}

  async resolve(items: CreateOrderRequest['items']): Promise<ResolvedCart> {
    const cart: ResolvedCart = { linesBySupplier: {}, totalAmount: 0 };
    const add = ([supplierId, line]: ReturnType<typeof toOrderLine>) => {
      (cart.linesBySupplier[supplierId] ??= []).push(line);
      cart.totalAmount += line.quantity * line.priceSnapshot;
    };

    for (const item of items) {
      if (item.productId) {
        const product = await this.products.findOne(item.productId);
        if (!product)
          throw new NotFoundException(`Product ${item.productId} not found`);
        add(toOrderLine(product, item.quantity, item.priceSnapshot));
      } else if (item.bundleId) {
        const bundle = await this.bundles.findById(item.bundleId);
        if (!bundle)
          throw new NotFoundException(`Bundle ${item.bundleId} not found`);
        for (const bundleItem of bundle.items) {
          const product =
            bundleItem.product &&
            (await this.products.findOne(bundleItem.product.id));
          if (!product) continue;
          add(
            toOrderLine(
              product,
              bundleItem.quantity * item.quantity,
              bundleItem.priceSnapshot,
              bundle.name,
            ),
          );
        }
      } else {
        throw new NotFoundException(
          'Order item must contain either productId or bundleId',
        );
      }
    }
    return cart;
  }
}
