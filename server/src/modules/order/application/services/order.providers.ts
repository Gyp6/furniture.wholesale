import type { Provider } from '@nestjs/common';

import { BundleService } from '@/modules/bundle/application/services/bundle.service';

import * as T from '../contracts/order-ports';

import { OrderLineResolver } from './order-line.resolver';
import { OrderNotificationService } from './order-notification.service';
import { OrderPlacementService } from './order-placement.service';
import { OrderQueryService } from './order-query.service';
import { OrderStatusService } from './order-status.service';
import { OrderFactory } from './order.factory';
import { OrderPresenter } from './order.presenter';
import { ParentStatusSync } from './parent-status.sync';
import { PrismaStockLedger } from './prisma-stock.ledger';
import { StockAvailabilityService } from './stock-availability.service';
import { SubOrderTransitionService } from './sub-order-transition.service';

/** Composition root of the order application layer: interface token -> implementation. */
export const ORDER_APPLICATION_PROVIDERS: Provider[] = [
  { provide: T.ORDER_PLACEMENT, useClass: OrderPlacementService },
  { provide: T.ORDER_QUERIES, useClass: OrderQueryService },
  { provide: T.ORDER_STATUS_WORKFLOW, useClass: OrderStatusService },
  { provide: T.ORDER_LINE_RESOLVER, useClass: OrderLineResolver },
  { provide: T.ORDER_FACTORY, useClass: OrderFactory },
  { provide: T.ORDER_NOTIFIER, useClass: OrderNotificationService },
  { provide: T.ORDER_PRESENTER, useClass: OrderPresenter },
  { provide: T.STOCK_LEDGER, useClass: PrismaStockLedger },
  { provide: T.SUB_ORDER_TRANSITIONS, useClass: SubOrderTransitionService },
  { provide: T.PARENT_STATUS_SYNC, useClass: ParentStatusSync },
  { provide: T.STOCK_AVAILABILITY, useClass: StockAvailabilityService },
  { provide: T.BUNDLE_READER, useExisting: BundleService },
];
