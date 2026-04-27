import { Injectable } from '@nestjs/common';
import { LoggerService } from '../../../common/logger/logger.service';
import { Order } from '../models/order.model';
import { InventoryService } from './inventory.service';
import { InvoiceService } from './invoice.service';
import { NotificationService } from './notification.service';
import { PaymentStrategy } from '../strategies/payment-strategy.interface';

@Injectable()
export class OrderFacadeService {
  constructor(
    private readonly inventoryService: InventoryService,
    private readonly invoiceService: InvoiceService,
    private readonly notificationService: NotificationService,
    private readonly logger: LoggerService,
  ) {}

  placeOrder(order: Order, paymentStrategy: PaymentStrategy) {
    this.logger.log(`Starting order process for order #${order.orderId}`);

    const available = this.inventoryService.checkAvailability(order);
    if (!available) {
      return {
        success: false,
        message: 'Some products are out of stock',
      };
    }

    const total = order.getTotal();
    const paymentSuccess = paymentStrategy.pay(total);

    if (!paymentSuccess) {
      return {
        success: false,
        message: 'Payment failed',
      };
    }

    this.inventoryService.reduceStock(order);
    const invoice = this.invoiceService.generateInvoice(order);
    const notification = this.notificationService.sendConfirmation(order);

    this.logger.log(`Order #${order.orderId} completed successfully`);

    return {
      success: true,
      message: 'Order placed successfully',
      invoice,
      notification,
    };
  }
}