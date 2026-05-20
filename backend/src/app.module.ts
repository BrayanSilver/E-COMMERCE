import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { ProductsModule } from './products/products.module';
import { CartModule } from './cart/cart.module';
import { OrdersModule } from './orders/orders.module';
import { UploadModule } from './upload/upload.module';
import { JsonStoreModule } from './common/json-store.module';

@Module({
  imports: [
    JsonStoreModule,
    AuthModule,
    ProductsModule,
    CartModule,
    OrdersModule,
    UploadModule,
  ],
})
export class AppModule {}
