import { Product } from './product.model';

export class OrderItem {
  constructor(
    public readonly product: Product,
    public readonly quantity: number,
  ) {}

  getSubtotal(): number {
    return this.product.price * this.quantity;
  }
}