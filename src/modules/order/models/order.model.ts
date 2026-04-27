
import { OrderItem } from './order-item.model';

export class Order {
  constructor(
    public readonly orderId: number,
    public readonly customerName: string,
    public readonly items: OrderItem[],
  ) {}

  getTotal(): number {
    return this.items.reduce((sum, item) => sum + item.getSubtotal(), 0);
  }
}