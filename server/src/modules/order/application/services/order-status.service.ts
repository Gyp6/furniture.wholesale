import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  type IOrderRepository,
  ORDER_REPOSITORY,
} from '@order/domain/contracts/order.contract';
import { OrderStatus } from '@prisma/client';

import type { IReqUser } from '@/common/types';

import {
  type IOrderPresenter,
  type IOrderStatusWorkflow,
  type ISubOrderTransitions,
  ORDER_PRESENTER,
  SUB_ORDER_TRANSITIONS,
} from '../contracts/order-ports';

/** Use case "change status": a sub-order transition, or a buyer action on the whole order. */
@Injectable()
export class OrderStatusService implements IOrderStatusWorkflow {
  constructor(
    @Inject(ORDER_REPOSITORY) private readonly orders: IOrderRepository,
    @Inject(SUB_ORDER_TRANSITIONS)
    private readonly subOrders: ISubOrderTransitions,
    @Inject(ORDER_PRESENTER) private readonly presenter: IOrderPresenter,
  ) {}

  async updateStatus(id: string, status: OrderStatus, user: IReqUser) {
    const updatedSubOrder = await this.subOrders.apply(id, status, user);
    if (updatedSubOrder) return this.presenter.subOrder(updatedSubOrder);

    const order = await this.orders.findById(id);
    if (
      !order ||
      (order.buyerId !== user.id && (user.role as string) !== 'ADMIN')
    ) {
      throw new NotFoundException(
        `Order or SubOrder with ID ${id} not found or access denied.`,
      );
    }
    if (status === OrderStatus.CANCELLED) {
      if (order.status !== OrderStatus.NEW) {
        throw new BadRequestException(
          `Cannot cancel order with status ${order.status}. Only new orders can be cancelled.`,
        );
      }
      for (const sub of order.subOrders)
        await this.orders.updateSubOrderStatus(sub.id, OrderStatus.CANCELLED);
      return this.presenter.order(
        await this.orders.updateStatus(id, OrderStatus.CANCELLED),
      );
    }
    if (
      order.status !== OrderStatus.SHIPPED ||
      status !== OrderStatus.DELIVERED
    ) {
      throw new BadRequestException(
        `Cannot change order status from ${order.status} to ${status}. Buyers can only mark shipped orders as delivered.`,
      );
    }
    return this.presenter.order(await this.orders.updateStatus(id, status));
  }
}
