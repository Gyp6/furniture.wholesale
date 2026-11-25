import { Injectable } from '@nestjs/common';
import { OrderStatus } from '@prisma/client';
import { nanoid } from 'nanoid';

import { Order, OrderItem, SubOrder } from '../../domain/entities';
import type { IOrderFactory, ResolvedCart } from '../contracts/order-ports';

const PLATFORM_FEE_RATE = 0.04;

/** Builds the Order aggregate (one sub-order per supplier) from a resolved cart. */
@Injectable()
export class OrderFactory implements IOrderFactory {
  build(
    buyerId: string,
    cart: ResolvedCart,
    shippingAddress?: string | null,
  ): Order {
    const orderId = nanoid();
    const subOrders = Object.entries(cart.linesBySupplier).map(
      ([supplierId, lines]) => {
        const subOrderId = nanoid();
        const items = lines.map(
          l =>
            new OrderItem(
              nanoid(),
              subOrderId,
              l.productId,
              l.quantity,
              l.priceSnapshot,
              l.titleSnapshot,
              l.skuSnapshot,
            ),
        );
        return new SubOrder(
          subOrderId,
          orderId,
          OrderStatus.NEW,
          supplierId,
          null,
          items,
          new Date(),
          new Date(),
        );
      },
    );
    return new Order(
      orderId,
      buyerId,
      OrderStatus.NEW,
      cart.totalAmount,
      cart.totalAmount * PLATFORM_FEE_RATE,
      subOrders,
      new Date(),
      new Date(),
      undefined,
      shippingAddress || null,
    );
  }
}
