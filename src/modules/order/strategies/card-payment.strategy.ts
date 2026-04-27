import { Injectable } from '@nestjs/common';
import { LoggerService } from '../../../common/logger/logger.service';
import { PaymentStrategy } from './payment-strategy.interface';

@Injectable()
export class CardPaymentStrategy implements PaymentStrategy {
  constructor(private readonly logger: LoggerService) {}

  pay(amount: number): boolean {
    this.logger.log(`Card payment selected. Amount: $${amount}`);
    console.log(`Charging card with $${amount}...`);
    return true;
  }
}