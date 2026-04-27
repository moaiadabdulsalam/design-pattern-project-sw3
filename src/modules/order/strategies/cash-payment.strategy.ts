import { Injectable } from '@nestjs/common';
import { LoggerService } from '../../../common/logger/logger.service';
import { PaymentStrategy } from './payment-strategy.interface';

@Injectable()
export class CashPaymentStrategy implements PaymentStrategy {
  constructor(private readonly logger: LoggerService) {}

  pay(amount: number): boolean {
    this.logger.log(`Cash payment selected. Amount: $${amount}`);
    console.log(`Payment of $${amount} will be collected in cash.`);
    return true;
  }
}