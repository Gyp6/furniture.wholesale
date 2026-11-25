import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import type { Order, SubOrder } from '../../domain/entities';
import type { IOrderPresenter } from '../contracts/order-ports';
import { OrderMapper } from '../mappers/order.mapper';

/**
 * The ONLY place that knows how OrderMapper is called.
 * The lab 8 mapper signature change (string -> { baseUrl }) is absorbed here:
 * 1 class, 2 call sites — instead of 9 call sites inside the old God Object.
 */
@Injectable()
export class OrderPresenter implements IOrderPresenter {
  constructor(private readonly config: ConfigService) {}

  order(order: Order) {
    const baseUrl = this.config.get<string>('BASE_URL') ?? '';
    return OrderMapper.toResponse(order, { baseUrl });
  }

  subOrder(subOrder: SubOrder) {
    const baseUrl = this.config.get<string>('BASE_URL') ?? '';
    return OrderMapper.subOrderToResponse(subOrder, { baseUrl });
  }
}
