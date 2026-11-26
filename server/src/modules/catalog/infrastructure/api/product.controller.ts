import {
  CreateProductRequest,
  UpdateProductRequest,
  UpdateProductStatusRequest,
  UploadUrlRequest,
} from '@catalog/application/dto/requests';
import {
  PriceListResponse,
  ProductResponse,
  UploadUrlResponse,
} from '@catalog/application/dto/responses';
import {
  PriceListExportService,
  PriceListService,
  ProductService,
} from '@catalog/application/services';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiProduces,
  ApiTags,
} from '@nestjs/swagger';
import { SkipThrottle } from '@nestjs/throttler';
import { AllowAnonymous, Roles } from '@thallesp/nestjs-better-auth';
import type { FastifyReply } from 'fastify';

import { ROLES } from '@/common/constants';
import { IReqUser } from '@/common/types';
import { CurrentAbility } from '@/core/decorators';
import type { AppAbility } from '@/infrastructure/casl/casl.ability-factory';
import { S3Service } from '@/infrastructure/s3/s3.service';

@ApiTags('Products')
@Controller('products')
export class ProductController {
  constructor(
    private readonly s3Service: S3Service,
    private readonly productService: ProductService,
    private readonly priceListService: PriceListService,
    private readonly priceListExportService: PriceListExportService,
  ) {}

  @ApiOperation({ summary: 'Get all active products' })
  @ApiOkResponse({ type: [ProductResponse] })
  @Get()
  @SkipThrottle()
  @AllowAnonymous()
  async findAll(@Req() { user }: { user: IReqUser | null }) {
    return this.productService.findAll(user);
  }

  @ApiOperation({ summary: 'Get my products (supplier only)' })
  @ApiOkResponse({ type: [ProductResponse] })
  @Get('my')
  @SkipThrottle()
  @Roles([ROLES.SUPPLIER, ROLES.ADMIN])
  async findMy(
    @Req() { user }: { user: IReqUser },
  ): Promise<ProductResponse[]> {
    return this.productService.findMyProducts(user.id);
  }

  @ApiOperation({
    summary: 'Wholesale price list in UAH (NBU exchange rate)',
  })
  @ApiOkResponse({ type: PriceListResponse })
  @Get('price-list')
  @SkipThrottle()
  @AllowAnonymous()
  async priceList(
    @Res({ passthrough: true }) reply: FastifyReply,
  ): Promise<PriceListResponse> {
    const list = await this.priceListService.getPriceList();
    reply.header('X-FX-Source', list.rateSource);
    reply.header('X-FX-Attempts', String(list.fxAttempts));
    if (list.degraded) reply.header('X-Degraded', 'fx');
    return list;
  }

  @ApiOperation({
    summary: 'Download wholesale price list as CSV for Excel / 1C',
  })
  @ApiProduces('text/csv')
  @ApiOkResponse({
    description: 'CSV: BOM, ";" separator, CRLF, decimal comma',
  })
  @Get('price-list/export')
  @SkipThrottle()
  @AllowAnonymous()
  async priceListExport(
    @Res({ passthrough: true }) reply: FastifyReply,
  ): Promise<string> {
    const file = await this.priceListExportService.exportCsv();
    reply.header('Content-Type', `${file.mimeType}; charset=utf-8`);
    reply.header(
      'Content-Disposition',
      `attachment; filename="${file.fileName}"`,
    );
    reply.header('X-FX-Source', file.rateSource);
    if (file.degraded) reply.header('X-Degraded', 'fx');
    return file.content;
  }

  @ApiOperation({ summary: 'Get product by id' })
  @ApiOkResponse({ type: ProductResponse })
  @Get(':id')
  @SkipThrottle()
  @AllowAnonymous()
  async findOne(@Param('id') id: string): Promise<ProductResponse> {
    return this.productService.findById(id);
  }

  @ApiOperation({ summary: 'Create product (supplier only)' })
  @ApiCreatedResponse({ type: ProductResponse })
  @Roles([ROLES.SUPPLIER, ROLES.ADMIN])
  @Post()
  async create(
    @Req() { user }: { user: IReqUser },
    @Body() dto: CreateProductRequest,
  ): Promise<ProductResponse> {
    return this.productService.create(user, dto);
  }

  @ApiOperation({ summary: 'Update product (owner only)' })
  @ApiOkResponse({ type: ProductResponse })
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateProductRequest,
    @CurrentAbility() ability: AppAbility,
  ): Promise<ProductResponse> {
    return this.productService.update(id, dto, ability);
  }

  @ApiOperation({ summary: 'Update product status (owner only)' })
  @ApiOkResponse({ type: ProductResponse })
  @Patch(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body() { status }: UpdateProductStatusRequest,
    @CurrentAbility() ability: AppAbility,
  ): Promise<ProductResponse> {
    return this.productService.updateStatus(id, status, ability);
  }

  @ApiOperation({ summary: 'Delete product (owner only)' })
  @ApiNoContentResponse()
  @HttpCode(HttpStatus.NO_CONTENT)
  @Delete(':id')
  async delete(
    @Param('id') id: string,
    @CurrentAbility() ability: AppAbility,
  ): Promise<void> {
    return this.productService.delete(id, ability);
  }

  @ApiOperation({ summary: 'Get presigned URL for product image upload' })
  @ApiCreatedResponse({ type: UploadUrlResponse })
  @Post('upload-url')
  async getUploadUrl(
    @Body() { mimeType }: UploadUrlRequest,
  ): Promise<UploadUrlResponse> {
    return await this.s3Service.getPresignedUploadUrl('products', mimeType);
  }
}
