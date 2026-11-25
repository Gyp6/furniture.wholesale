import { Inject, Injectable } from '@nestjs/common';
import {
  type IOrderRepository,
  ORDER_REPOSITORY,
} from '@order/domain/contracts/order.contract';

import type { IReqUser } from '@/common/types';

import {
  type IOrderFactory,
  type IOrderLineResolver,
  type IOrderNotifier,
  type IOrderPlacement,
  type IOrderPresenter,
  ORDER_FACTORY,
  ORDER_LINE_RESOLVER,
  ORDER_NOTIFIER,
  ORDER_PRESENTER,
} from '../contracts/order-ports';
import type { CreateOrderRequest } from '../dto/requests/create-order.request';

/** Use case "place an order": resolve cart -> build aggregate -> save -> notify. */
@Injectable()
export class OrderPlacementService implements IOrderPlacement {
  constructor(
    @Inject(ORDER_REPOSITORY) private readonly orders: IOrderRepository,
    @Inject(ORDER_LINE_RESOLVER) private readonly lines: IOrderLineResolver,
    @Inject(ORDER_FACTORY) private readonly factory: IOrderFactory,
    @Inject(ORDER_NOTIFIER) private readonly notifier: IOrderNotifier,
    @Inject(ORDER_PRESENTER) private readonly presenter: IOrderPresenter,
  ) {}

  async create(user: IReqUser, dto: CreateOrderRequest) {
    const cart = await this.lines.resolve(dto.items);
    const saved = await this.orders.create(
      this.factory.build(user.id, cart, dto.shippingAddress),
    );
    void this.notifier.orderPlaced(saved);
    return this.presenter.order(saved);
  }
}
