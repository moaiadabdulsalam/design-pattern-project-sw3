import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateOrderDto } from '../dto/create-order.dto';
import { Order } from '../models/order.model';
import { OrderItem } from '../models/order-item.model';
import { InventoryService } from './inventory.service';
import { OrderFacadeService } from './order-facade.service';
import { PaymentStrategyFactory } from '../strategies/payment-strategy.factory';

@Injectable()
export class OrdersService {
  private currentOrderId = 100;

  constructor(
    private readonly inventoryService: InventoryService,
    private readonly orderFacade: OrderFacadeService,
    private readonly paymentStrategyFactory: PaymentStrategyFactory,
  ) {}

  createOrder(dto: CreateOrderDto) {
    const items = dto.items.map((itemDto) => {
      const product = this.inventoryService.findProductById(itemDto.productId);
      if (!product) {
        throw new BadRequestException(
          `Product with id ${itemDto.productId} not found`,
        );
      }

      return new OrderItem(product, itemDto.quantity);
    });

    const order = new Order(++this.currentOrderId, dto.customerName, items);
    const paymentStrategy = this.paymentStrategyFactory.create(dto.paymentMethod);

    return this.orderFacade.placeOrder(order, paymentStrategy);
  }

  getProducts() {
    return this.inventoryService.getProducts();
  }
}