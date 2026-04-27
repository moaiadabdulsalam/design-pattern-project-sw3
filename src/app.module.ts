import { Module } from '@nestjs/common';
import { OrderModule } from './modules/order/order.module';
import { LoggerService } from './common/logger/logger.service';

@Module({
  imports: [OrderModule],
  providers: [LoggerService],
})
export class AppModule {}
