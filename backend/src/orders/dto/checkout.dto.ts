import { IsEnum, IsString, MinLength } from 'class-validator';
import { PaymentMethod } from '../../common/types';

export class CheckoutDto {
  @IsString()
  @MinLength(10)
  shippingAddress!: string;

  @IsEnum(['credit_card', 'pix', 'boleto'])
  paymentMethod!: PaymentMethod;
}
