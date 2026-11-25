import {
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  type IOrderRepository,
  ORDER_REPOSITORY,
} from '@order/domain/contracts/order.contract';

import type { IReqUser } from '@/common/types';

import {
  type IOrderPresenter,
  type IOrderQueries,
  ORDER_PRESENTER,
} from '../contracts/order-ports';
import type {
  OrderResponse,
  SubOrderResponse,
} from '../dto/responses/order.response';

const isAdmin = (user: IReqUser) => (user.role as string) === 'ADMIN';

/** Read side: lists and details of orders / sub-orders with access checks. */
@Injectable()
export class OrderQueryService implements IOrderQueries {
  constructor(
    @Inject(ORDER_REPOSITORY) private readonly orders: IOrderRepository,
    @Inject(ORDER_PRESENTER) private readonly presenter: IOrderPresenter,
  ) {}

  async findAllByUser(user: IReqUser): Promise<OrderResponse[]> {
    const orders = await this.orders.findAllByBuyerId(user.id);
    return orders.map(o => this.presenter.order(o));
  }

  async findReceivedOrders(user: IReqUser): Promise<SubOrderResponse[]> {
    if (user.role !== 'SUPPLIER' && !isAdmin(user)) {
      throw new ForbiddenException(
        'Only suppliers can access received orders.',
      );
    }
    const subOrders = await this.orders.findAllBySupplierId(user.id);
    return subOrders.map(s => this.presenter.subOrder(s));
  }

  async findOne(
    id: string,
    user: IReqUser,
  ): Promise<OrderResponse | SubOrderResponse> {
    const order = await this.orders.findById(id);
    if (order && (order.buyerId === user.id || isAdmin(user)))
      return this.presenter.order(order);

    const subOrder = await this.orders.findSubOrderById(id);
    if (subOrder && (subOrder.supplierId === user.id || isAdmin(user)))
      return this.presenter.subOrder(subOrder);

    throw new NotFoundException(
      `Order or SubOrder with ID ${id} not found or access denied.`,
    );
  }
}
