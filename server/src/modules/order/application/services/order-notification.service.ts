import { Injectable, Logger } from '@nestjs/common';
import type { OrderStatus } from '@prisma/client';

import { MailService } from '@/infrastructure/mail/mail.service';

import type { Order, SubOrder } from '../../domain/entities';
import type { IOrderNotifier } from '../contracts/order-ports';
import { OrderMapper } from '../mappers/order.mapper';

import { mailerFor } from './order-status-mail.table';

/** All order e-mails. Never rejects: a mail failure must not fail the order. */
@Injectable()
export class OrderNotificationService implements IOrderNotifier {
  private readonly logger = new Logger(OrderNotificationService.name);

  constructor(private readonly mail: MailService) {}

  async orderPlaced(order: Order): Promise<void> {
    try {
      if (order.buyer?.email) {
        await this.mail.sendOrderConfirmation(
          order.buyer.email,
          OrderMapper.toConfirmationMailData(order),
        );
      }
      for (const sub of order.subOrders) {
        if (sub.supplier?.email) {
          await this.mail.sendSupplierNotification(
            sub.supplier.email,
            OrderMapper.toSupplierMailData(order, sub),
          );
        }
      }
    } catch (err) {
      this.logger.error(
        `Failed to enqueue order emails for ${order.id}: ${(err as Error).message}`,
      );
    }
  }

  async statusChanged(
    subOrder: SubOrder,
    newStatus: OrderStatus,
  ): Promise<void> {
    try {
      const buyerEmail = subOrder.buyer?.email;
      if (!buyerEmail) return;
      const send = mailerFor(subOrder.status, newStatus);
      await send(this.mail, buyerEmail, OrderMapper.toStatusMailData(subOrder));
    } catch (err) {
      this.logger.error(
        `Failed to send status email for sub-order ${subOrder.id}: ${(err as Error).message}`,
      );
    }
  }
}
