import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { JsonStoreService } from '../common/json-store.service';
import { Cart, CartItem, Product } from '../common/types';
import { ProductsService } from '../products/products.service';
import { AddToCartDto } from './dto/add-to-cart.dto';

export interface CartLine {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  stock: number;
  image: string;
  subtotal: number;
}

@Injectable()
export class CartService {
  constructor(
    private readonly store: JsonStoreService,
    private readonly products: ProductsService,
  ) {}

  private getCarts(): Cart[] {
    return this.store.read<Cart[]>('carts.json');
  }

  private saveCarts(carts: Cart[]): void {
    this.store.write('carts.json', carts);
  }

  private getOrCreateCart(userId: string): Cart {
    const carts = this.getCarts();
    let cart = carts.find((c) => c.userId === userId);
    if (!cart) {
      cart = { userId, items: [] };
      carts.push(cart);
      this.saveCarts(carts);
    }
    return cart;
  }

  getCart(userId: string) {
    const cart = this.getOrCreateCart(userId);
    return this.enrichCart(cart);
  }

  addItem(userId: string, dto: AddToCartDto) {
    const product = this.products.findOne(dto.productId);
    if (product.stock < dto.quantity) {
      throw new BadRequestException('Estoque insuficiente');
    }

    const carts = this.getCarts();
    const cart = this.getOrCreateCart(userId);
    const existing = cart.items.find((i) => i.productId === dto.productId);

    if (existing) {
      const newQty = existing.quantity + dto.quantity;
      if (newQty > product.stock) {
        throw new BadRequestException('Estoque insuficiente');
      }
      existing.quantity = newQty;
    } else {
      cart.items.push({ productId: dto.productId, quantity: dto.quantity });
    }

    const index = carts.findIndex((c) => c.userId === userId);
    carts[index] = cart;
    this.saveCarts(carts);

    return this.enrichCart(cart);
  }

  updateQuantity(userId: string, productId: string, quantity: number) {
    const product = this.products.findOne(productId);
    if (quantity > product.stock) {
      throw new BadRequestException('Estoque insuficiente');
    }

    const carts = this.getCarts();
    const cart = this.getOrCreateCart(userId);
    const item = cart.items.find((i) => i.productId === productId);
    if (!item) throw new NotFoundException('Item não está no carrinho');

    if (quantity <= 0) {
      cart.items = cart.items.filter((i) => i.productId !== productId);
    } else {
      item.quantity = quantity;
    }

    const index = carts.findIndex((c) => c.userId === userId);
    carts[index] = cart;
    this.saveCarts(carts);

    return this.enrichCart(cart);
  }

  removeItem(userId: string, productId: string) {
    return this.updateQuantity(userId, productId, 0);
  }

  clearCart(userId: string) {
    const carts = this.getCarts();
    const index = carts.findIndex((c) => c.userId === userId);
    if (index >= 0) {
      carts[index].items = [];
      this.saveCarts(carts);
    }
    return { items: [], total: 0 };
  }

  private enrichCart(cart: Cart) {
    const items: CartLine[] = [];
    let total = 0;

    for (const item of cart.items) {
      let product: Product;
      try {
        product = this.products.findOne(item.productId);
      } catch {
        continue;
      }

      const subtotal = product.price * item.quantity;
      total += subtotal;
      items.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        stock: product.stock,
        image: product.image,
        subtotal,
      });
    }

    return { items, total };
  }
}
