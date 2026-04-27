import { Injectable } from '@nestjs/common';
import { LoggerService } from '../../../common/logger/logger.service';
import { Order } from '../models/order.model';

@Injectable()
export class InvoiceService {
  constructor(private readonly logger: LoggerService) {}

  generateInvoice(order: Order): Record<string, unknown> {
    this.logger.log(`Generating invoice for order #${order.orderId}`);

    return {
      orderId: order.orderId,
      customerName: order.customerName,
      items: order.items.map((item) => ({
        productName: item.product.name,
        unitPrice: item.product.price,
        quantity: item.quantity,
        subtotal: item.getSubtotal(),
      })),
      total: order.getTotal(),
    };
  }
}