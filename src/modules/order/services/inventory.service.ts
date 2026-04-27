import { Injectable } from '@nestjs/common';
import { Order } from '../models/order.model';
import { Product } from '../models/product.model';
import { LoggerService } from '../../../common/logger/logger.service';

@Injectable()
export class InventoryService {
  private readonly products: Product[] = [
    new Product(1, 'Laptop', 800, 5),
    new Product(2, 'Mouse', 20, 10),
    new Product(3, 'Keyboard', 50, 3),
  ];

  constructor(private readonly logger: LoggerService) {}

  findProductById(id: number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }

  checkAvailability(order: Order): boolean {
    for (const item of order.items) {
      if (item.product.stock < item.quantity) {
        this.logger.log(`Insufficient stock for ${item.product.name}`);
        return false;
      }
    }

    this.logger.log(`All items available for order #${order.orderId}`);
    return true;
  }

  reduceStock(order: Order): void {
    for (const item of order.items) {
      item.product.stock -= item.quantity;
      this.logger.log(
        `Updated stock for ${item.product.name}, remaining: ${item.product.stock}`,
      );
    }
  }

  getProducts(): Product[] {
    return this.products;
  }
}