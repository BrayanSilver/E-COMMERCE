import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { JsonStoreService } from '../common/json-store.service';
import { Order, OrderStatus, PaymentMethod } from '../common/types';
import { ProductsService } from '../products/products.service';
import { CartService } from '../cart/cart.service';
import { CheckoutDto } from './dto/checkout.dto';
import { AuthService } from '../auth/auth.service';

@Injectable()
export class OrdersService {
  constructor(
    private readonly store: JsonStoreService,
    private readonly products: ProductsService,
    private readonly cart: CartService,
    private readonly auth: AuthService,
  ) {}

  private getOrders(): Order[] {
    return this.store.read<Order[]>('orders.json');
  }

  private saveOrders(orders: Order[]): void {
    this.store.write('orders.json', orders);
  }

  findAll(admin = false, userId?: string): Order[] {
    const orders = this.getOrders();
    if (admin) return orders.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return orders
      .filter((o) => o.userId === userId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  findOne(id: string, userId?: string, isAdmin = false): Order {
    const order = this.getOrders().find((o) => o.id === id);
    if (!order) throw new NotFoundException('Pedido não encontrado');
    if (!isAdmin && order.userId !== userId) {
      throw new NotFoundException('Pedido não encontrado');
    }
    return order;
  }

  async checkout(userId: string, dto: CheckoutDto) {
    const cart = this.cart.getCart(userId);
    if (!cart.items.length) {
      throw new BadRequestException('Carrinho vazio');
    }

    for (const item of cart.items) {
      const product = this.products.findOne(item.productId);
      if (product.stock < item.quantity) {
        throw new BadRequestException(
          `Estoque insuficiente: ${product.name}`,
        );
      }
    }

    const user = await this.auth.me(userId);
    const paymentResult = this.simulatePayment(dto.paymentMethod, cart.total);

    const order: Order = {
      id: uuid(),
      userId,
      userName: user.name,
      items: cart.items.map((i) => ({
        productId: i.productId,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
      })),
      total: cart.total,
      status: paymentResult.success ? 'paid' : 'failed',
      paymentMethod: dto.paymentMethod,
      paymentId: paymentResult.paymentId,
      shippingAddress: dto.shippingAddress,
      createdAt: new Date().toISOString(),
    };

    if (paymentResult.success) {
      for (const item of cart.items) {
        this.products.decreaseStock(item.productId, item.quantity);
      }
      this.cart.clearCart(userId);
    }

    const orders = this.getOrders();
    orders.push(order);
    this.saveOrders(orders);

    return {
      order,
      payment: paymentResult,
    };
  }

  updateStatus(id: string, status: OrderStatus): Order {
    const orders = this.getOrders();
    const index = orders.findIndex((o) => o.id === id);
    if (index === -1) throw new NotFoundException('Pedido não encontrado');

    orders[index].status = status;
    this.saveOrders(orders);
    return orders[index];
  }

  private simulatePayment(method: PaymentMethod, total: number) {
    const paymentId = `pay_${uuid().slice(0, 8)}`;
    const failCard = method === 'credit_card' && total > 5000;

    if (failCard) {
      return {
        success: false,
        paymentId,
        message: 'Pagamento recusado pelo emissor (simulação)',
        method,
      };
    }

    const messages: Record<PaymentMethod, string> = {
      credit_card: 'Cartão aprovado (simulação)',
      pix: 'PIX confirmado (simulação)',
      boleto: 'Boleto gerado — confirmação em até 2 dias (simulação)',
    };

    return {
      success: true,
      paymentId,
      message: messages[method],
      method,
    };
  }
}
