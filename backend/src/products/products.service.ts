import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { JsonStoreService } from '../common/json-store.service';
import { Product } from '../common/types';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly store: JsonStoreService) {}

  findAll(): Product[] {
    return this.store.read<Product[]>('products.json');
  }

  findOne(id: string): Product {
    const product = this.findAll().find((p) => p.id === id);
    if (!product) throw new NotFoundException('Produto não encontrado');
    return product;
  }

  create(dto: CreateProductDto): Product {
    const products = this.findAll();
    const product: Product = {
      id: uuid(),
      ...dto,
      image: dto.image || '/products/p1.svg',
    };
    products.push(product);
    this.store.write('products.json', products);
    return product;
  }

  update(id: string, dto: UpdateProductDto): Product {
    const products = this.findAll();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) throw new NotFoundException('Produto não encontrado');

    products[index] = { ...products[index], ...dto };
    this.store.write('products.json', products);
    return products[index];
  }

  remove(id: string): void {
    const products = this.findAll();
    const filtered = products.filter((p) => p.id !== id);
    if (filtered.length === products.length) {
      throw new NotFoundException('Produto não encontrado');
    }
    this.store.write('products.json', filtered);
  }

  decreaseStock(productId: string, quantity: number): void {
    const products = this.findAll();
    const index = products.findIndex((p) => p.id === productId);
    if (index === -1) throw new NotFoundException('Produto não encontrado');

    if (products[index].stock < quantity) {
      throw new BadRequestException(
        `Estoque insuficiente para ${products[index].name}`,
      );
    }

    products[index].stock -= quantity;
    this.store.write('products.json', products);
  }
}
