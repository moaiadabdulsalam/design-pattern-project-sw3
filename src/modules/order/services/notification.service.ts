import { Injectable } from '@nestjs/common';
import { LoggerService } from '../../../common/logger/logger.service';
import { Order } from '../models/order.model';

@Injectable()
export class NotificationService {
  constructor(private readonly logger: LoggerService) {}

  sendConfirmation(order: Order): string {
    this.logger.log(`Sending confirmation for order #${order.orderId}`);
    return `Notification sent to ${order.customerName} for order #${order.orderId}`;
  }
  
}