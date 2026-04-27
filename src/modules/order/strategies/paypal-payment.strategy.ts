import { Injectable } from "@nestjs/common";
import { LoggerService } from "../../../common/logger/logger.service";
import { PaymentStrategy } from "./payment-strategy.interface";

@Injectable()
export class PaypalPaymentStrategy implements PaymentStrategy{
    constructor(private readonly logger: LoggerService) {}
    pay(amount: number): boolean {
        this.logger.log(`PayPal payment selected. Amount: $${amount}`);
        console.log(`Processing PayPal payment of $${amount}...`);
        return true;
    }
}