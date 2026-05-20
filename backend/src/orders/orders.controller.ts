import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CheckoutDto } from './dto/checkout.dto';
import { Request } from 'express';
import { OrderStatus } from '../common/types';

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Get()
  findMine(@Req() req: Request & { user: { sub: string; role: string } }) {
    const isAdmin = req.user.role === 'admin';
    return this.orders.findAll(isAdmin, req.user.sub);
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
    @Req() req: Request & { user: { sub: string; role: string } },
  ) {
    return this.orders.findOne(id, req.user.sub, req.user.role === 'admin');
  }

  @Post('checkout')
  checkout(
    @Req() req: Request & { user: { sub: string } },
    @Body() dto: CheckoutDto,
  ) {
    return this.orders.checkout(req.user.sub, dto);
  }

  @UseGuards(RolesGuard)
  @Roles('admin')
  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: OrderStatus,
  ) {
    return this.orders.updateStatus(id, status);
  }
}
