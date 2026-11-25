/**
 * Lab 8 — contracts (ports) of the order application layer.
 *
 * The former God Object `OrderService` (WMC 77, CBO 21, LCOM 0.89) is split
 * into small classes that know each other ONLY through these interfaces,
 * injected by token (Dependency Inversion + constructor injection).
 */
import type { OrderStatus } from '@prisma/client';

import type { IReqUser } from '@/common/types';
import type { BundleService } from '@/modules/bundle/application/services/bundle.service';

import type { Order, SubOrder } from '../../domain/entities';
import type { CreateOrderRequest } from '../dto/requests/create-order.request';
import type {
  OrderResponse,
  SubOrderResponse,
} from '../dto/responses/order.response';

export const ORDER_PLACEMENT = 'ORDER_PLACEMENT';
export const ORDER_QUERIES = 'ORDER_QUERIES';
export const ORDER_STATUS_WORKFLOW = 'ORDER_STATUS_WORKFLOW';
export const ORDER_LINE_RESOLVER = 'ORDER_LINE_RESOLVER';
export const ORDER_FACTORY = 'ORDER_FACTORY';
export const ORDER_NOTIFIER = 'ORDER_NOTIFIER';
export const ORDER_PRESENTER = 'ORDER_PRESENTER';
export const STOCK_LEDGER = 'STOCK_LEDGER';
export const SUB_ORDER_TRANSITIONS = 'SUB_ORDER_TRANSITIONS';
export const PARENT_STATUS_SYNC = 'PARENT_STATUS_SYNC';
export const BUNDLE_READER = 'BUNDLE_READER';
export const STOCK_AVAILABILITY = 'STOCK_AVAILABILITY';

/* ---------- value types ---------- */
export interface OrderLine {
  productId: string;
  quantity: number;
  priceSnapshot: number;
  titleSnapshot: string;
  skuSnapshot: string;
}
/** Validated order lines grouped by supplier + order total. */
export interface ResolvedCart {
  linesBySupplier: Record<string, OrderLine[]>;
  totalAmount: number;
}
export interface StockCheck {
  productId: string;
  title: string;
  requested: number;
  available: number;
  sufficient: boolean;
}
export type StockRequest = Array<{ productId: string; quantity: number }>;

/* ---------- use cases (used by the controller) ---------- */
export interface IOrderPlacement {
  create(user: IReqUser, dto: CreateOrderRequest): Promise<OrderResponse>;
}
export interface IOrderQueries {
  findAllByUser(user: IReqUser): Promise<OrderResponse[]>;
  findReceivedOrders(user: IReqUser): Promise<SubOrderResponse[]>;
  findOne(
    id: string,
    user: IReqUser,
  ): Promise<OrderResponse | SubOrderResponse>;
}
export interface IOrderStatusWorkflow {
  updateStatus(
    id: string,
    status: OrderStatus,
    user: IReqUser,
  ): Promise<OrderResponse | SubOrderResponse>;
}

/* ---------- collaborators ---------- */
export interface IOrderLineResolver {
  resolve(items: CreateOrderRequest['items']): Promise<ResolvedCart>;
}
export interface IStockAvailability {
  checkStock(items: StockRequest): Promise<StockCheck[]>;
}
export interface IOrderFactory {
  build(
    buyerId: string,
    cart: ResolvedCart,
    shippingAddress?: string | null,
  ): Order;
}
/** Fire-and-forget notifications: never reject, log failures themselves. */
export interface IOrderNotifier {
  orderPlaced(order: Order): Promise<void>;
  statusChanged(subOrder: SubOrder, newStatus: OrderStatus): Promise<void>;
}
export interface IOrderPresenter {
  order(order: Order): OrderResponse;
  subOrder(subOrder: SubOrder): SubOrderResponse;
}
export interface IStockLedger {
  reserve(subOrder: SubOrder): Promise<void>;
}
/** Sub-order transitions; resolves to null when `id` is not a sub-order. */
export interface ISubOrderTransitions {
  apply(
    id: string,
    status: OrderStatus,
    user: IReqUser,
  ): Promise<SubOrder | null>;
}
export interface IParentStatusSync {
  sync(orderId: string): Promise<void>;
}
export type IBundleReader = Pick<BundleService, 'findById'>;
