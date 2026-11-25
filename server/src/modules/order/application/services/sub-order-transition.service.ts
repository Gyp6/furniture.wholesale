import { Inject, Injectable } from '@nestjs/common';
import {
  type IOrderRepository,
  ORDER_REPOSITORY,
} from '@order/domain/contracts/order.contract';
import type { OrderStatus } from '@prisma/client';

import type { IReqUser } from '@/common/types';

import {
  type IOrderNotifier,
  type IParentStatusSync,
  type IStockLedger,
  type ISubOrderTransitions,
  ORDER_NOTIFIER,
  PARENT_STATUS_SYNC,
  STOCK_LEDGER,
} from '../contracts/order-ports';

import * as policy from './sub-order.policy';

/** Supplier / buyer actions on ONE sub-order: validate, reserve stock, save, notify, sync parent. */
@Injectable()
export class SubOrderTransitionService implements ISubOrderTransitions {
  constructor(
    @Inject(ORDER_REPOSITORY) private readonly orders: IOrderRepository,
    @Inject(STOCK_LEDGER) private readonly stock: IStockLedger,
    @Inject(ORDER_NOTIFIER) private readonly notifier: IOrderNotifier,
    @Inject(PARENT_STATUS_SYNC) private readonly parent: IParentStatusSync,
  ) {}

  async apply(id: string, status: OrderStatus, user: IReqUser) {
    const subOrder = await this.orders.findSubOrderById(id);
    if (!subOrder) return null;

    if (subOrder.supplierId === user.id || policy.isAdmin(user.role)) {
      policy.assertSupplierTransition(subOrder.status, status);
      if (policy.reservesStock(subOrder.status, status))
        await this.stock.reserve(subOrder);
    } else if (subOrder.buyer?.id === user.id) {
      policy.assertBuyerTransition(subOrder.status, status);
    } else {
      policy.denyAccess(id);
    }

    const updated = await this.orders.updateSubOrderStatus(id, status);
    void this.notifier.statusChanged(subOrder, status);
    await this.parent.sync(subOrder.orderId);
    return updated;
  }
}
