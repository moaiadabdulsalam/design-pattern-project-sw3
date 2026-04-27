import { BadRequestException, Injectable } from '@nestjs/common';
import { PaymentMethod } from '../dto/create-order.dto';
import { CardPaymentStrategy } from './card-payment.strategy';
import { CashPaymentStrategy } from './cash-payment.strategy';
import { PaypalPaymentStrategy } from './paypal-payment.strategy';
import { PaymentStrategy } from './payment-strategy.interface';

@Injectable()
export class PaymentStrategyFactory {
  constructor(
    private readonly cashStrategy: CashPaymentStrategy,
    private readonly cardStrategy: CardPaymentStrategy,
    private readonly paypalStrategy: PaypalPaymentStrategy,
  ) {}

  create(method: PaymentMethod): PaymentStrategy {
    switch (method) {
      case PaymentMethod.CASH:
        return this.cashStrategy;
      case PaymentMethod.CARD:
        return this.cardStrategy;
      case PaymentMethod.PAYPAL:
        return this.paypalStrategy;
      default:
        throw new BadRequestException('Unsupported payment method');
    }
  }
}