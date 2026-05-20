import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { Request } from 'express';

@Controller('cart')
@UseGuards(JwtAuthGuard)
export class CartController {
  constructor(private readonly cart: CartService) {}

  @Get()
  getCart(@Req() req: Request & { user: { sub: string } }) {
    return this.cart.getCart(req.user.sub);
  }

  @Post('items')
  addItem(
    @Req() req: Request & { user: { sub: string } },
    @Body() dto: AddToCartDto,
  ) {
    return this.cart.addItem(req.user.sub, dto);
  }

  @Patch('items/:productId')
  updateQuantity(
    @Req() req: Request & { user: { sub: string } },
    @Param('productId') productId: string,
    @Body('quantity') quantity: number,
  ) {
    return this.cart.updateQuantity(req.user.sub, productId, quantity);
  }

  @Delete('items/:productId')
  removeItem(
    @Req() req: Request & { user: { sub: string } },
    @Param('productId') productId: string,
  ) {
    return this.cart.removeItem(req.user.sub, productId);
  }

  @Delete()
  clear(@Req() req: Request & { user: { sub: string } }) {
    return this.cart.clearCart(req.user.sub);
  }
}
