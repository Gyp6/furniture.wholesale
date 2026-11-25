import { BadRequestException, NotFoundException } from '@nestjs/common';
import { OrderStatus } from '@prisma/client';

/** Allowed supplier transitions (data, not branches). */
const SUPPLIER_TRANSITIONS: Readonly<
  Partial<Record<OrderStatus, readonly OrderStatus[]>>
> = {
  NEW: [OrderStatus.PROCESSING, OrderStatus.CANCELLED],
  PROCESSING: [OrderStatus.SHIPPED, OrderStatus.CANCELLED],
};

export function assertSupplierTransition(
  from: OrderStatus,
  to: OrderStatus,
): void {
  if (!(SUPPLIER_TRANSITIONS[from] ?? []).includes(to)) {
    throw new BadRequestException(
      `Cannot change sub-order status from ${from} to ${to}.`,
    );
  }
}

export function assertBuyerTransition(
  from: OrderStatus,
  to: OrderStatus,
): void {
  if (from !== OrderStatus.SHIPPED || to !== OrderStatus.DELIVERED) {
    throw new BadRequestException(
      `Buyers can only mark shipped sub-orders as delivered.`,
    );
  }
}

export function denyAccess(id: string): never {
  throw new NotFoundException(
    `Sub-order with ID ${id} not found or access denied.`,
  );
}

/** Stock is reserved when the supplier accepts the sub-order. */
export const reservesStock = (from: OrderStatus, to: OrderStatus) =>
  from === OrderStatus.NEW && to === OrderStatus.PROCESSING;

export const isAdmin = (role: unknown) => role === 'ADMIN';
