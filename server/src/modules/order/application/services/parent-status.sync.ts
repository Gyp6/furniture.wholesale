import { Inject, Injectable } from '@nestjs/common';
import {
  type IOrderRepository,
  ORDER_REPOSITORY,
} from '@order/domain/contracts/order.contract';
import { OrderStatus } from '@prisma/client';

import type { IParentStatusSync } from '../contracts/order-ports';

const { DELIVERED, SHIPPED, CANCELLED, PROCESSING } = OrderStatus;

/** Parent order status derived from its sub-orders (first matching rule wins). */
const RULES: ReadonlyArray<
  [OrderStatus, (statuses: OrderStatus[]) => boolean]
> = [
  [DELIVERED, s => s.every(x => x === DELIVERED)],
  [SHIPPED, s => s.every(x => x === SHIPPED || x === DELIVERED)],
  [CANCELLED, s => s.every(x => x === CANCELLED)],
  [
    PROCESSING,
    s => s.some(x => x === PROCESSING || x === SHIPPED || x === DELIVERED),
  ],
];

@Injectable()
export class ParentStatusSync implements IParentStatusSync {
  constructor(
    @Inject(ORDER_REPOSITORY) private readonly orders: IOrderRepository,
  ) {}

  async sync(orderId: string): Promise<void> {
    const order = await this.orders.findById(orderId);
    if (!order) return;
    const statuses = order.subOrders.map(s => s.status);
    const next = RULES.find(([, matches]) => matches(statuses))?.[0];
    if (next && next !== order.status)
      await this.orders.updateStatus(orderId, next);
  }
}
