import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Patch,
  Post,
  Req,
} from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SkipThrottle } from '@nestjs/throttler';
import {
  type IOrderPlacement,
  type IOrderQueries,
  type IOrderStatusWorkflow,
  type IStockAvailability,
  ORDER_PLACEMENT,
  ORDER_QUERIES,
  ORDER_STATUS_WORKFLOW,
  STOCK_AVAILABILITY,
} from '@order/application/contracts/order-ports';
import { CreateOrderRequest } from '@order/application/dto/requests/create-order.request';
import { OrderResponse } from '@order/application/dto/responses/order.response';
import { OrderStatus } from '@prisma/client';

import { IReqUser } from '@/common/types';

@ApiTags('Orders')
@Controller('orders')
export class OrderController {
  constructor(
    @Inject(ORDER_PLACEMENT) private readonly placement: IOrderPlacement,
    @Inject(ORDER_QUERIES) private readonly queries: IOrderQueries,
    @Inject(ORDER_STATUS_WORKFLOW)
    private readonly workflow: IOrderStatusWorkflow,
    @Inject(STOCK_AVAILABILITY) private readonly stock: IStockAvailability,
  ) {}

  @ApiOperation({
    summary: 'Create a new order from active space bundle items',
  })
  @ApiOkResponse({ type: OrderResponse })
  @Post()
  create(@Req() { user }: { user: IReqUser }, @Body() dto: CreateOrderRequest) {
    return this.placement.create(user, dto);
  }

  @ApiOperation({ summary: 'Get current user placed orders' })
  @SkipThrottle()
  @Get('my')
  findMy(@Req() { user }: { user: IReqUser }) {
    return this.queries.findAllByUser(user);
  }

  @ApiOperation({ summary: 'Get orders received by the supplier' })
  @SkipThrottle()
  @Get('received')
  findReceived(@Req() { user }: { user: IReqUser }) {
    return this.queries.findReceivedOrders(user);
  }

  @ApiOperation({ summary: 'Get details of a single order or sub-order' })
  @SkipThrottle()
  @Get(':id')
  findOne(@Param('id') id: string, @Req() { user }: { user: IReqUser }) {
    return this.queries.findOne(id, user);
  }

  @ApiOperation({ summary: 'Update status of order or sub-order' })
  @SkipThrottle()
  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: OrderStatus,
    @Req() { user }: { user: IReqUser },
  ) {
    return this.workflow.updateStatus(id, status, user);
  }

  @ApiOperation({ summary: 'Check stock availability for items' })
  @SkipThrottle()
  @Post('check-stock')
  checkStock(
    @Body('items') items: Array<{ productId: string; quantity: number }>,
  ) {
    return this.stock.checkStock(items);
  }
}
