import { Module } from '@nestjs/common';
import { OrdersController } from './controllers/order.controller';
import { InventoryService } from './services/inventory.service';
import { InvoiceService } from './services/invoice.service';
import { NotificationService } from './services/notification.service';
import { OrderFacadeService } from './services/order-facade.service';
import { OrdersService } from './services/orders.service';
import { LoggerService } from '../../common/logger/logger.service';
import { CashPaymentStrategy } from './strategies/cash-payment.strategy';
import { CardPaymentStrategy } from './strategies/card-payment.strategy';
import { PaypalPaymentStrategy } from './strategies/paypal-payment.strategy';
import { PaymentStrategyFactory } from './strategies/payment-strategy.factory';

@Module({
  controllers: [OrdersController],
   providers: [
    LoggerService,
    CashPaymentStrategy,
    CardPaymentStrategy,
    PaypalPaymentStrategy,
    PaymentStrategyFactory,
    InventoryService,
    InvoiceService,
    NotificationService,
    OrderFacadeService,
    OrdersService,
  ],
})
export class OrderModule {}
