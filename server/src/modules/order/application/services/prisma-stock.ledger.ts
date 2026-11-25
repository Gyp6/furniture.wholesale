import { Injectable } from '@nestjs/common';

import { PrismaService } from '@/infrastructure/prisma/prisma.service';

import type { SubOrder } from '../../domain/entities';
import type { IStockLedger } from '../contracts/order-ports';

/** Stock reservation when a supplier accepts a sub-order (NEW -> PROCESSING). */
@Injectable()
export class PrismaStockLedger implements IStockLedger {
  constructor(private readonly prisma: PrismaService) {}

  async reserve(subOrder: SubOrder): Promise<void> {
    for (const item of subOrder.items) {
      await this.prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }
  }
}
