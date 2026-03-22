import { Injectable } from '@nestjs/common';
import { SaleConsume } from '@/Application/Sale/Consumer/sale-consume';
import { OnEvent } from '@nestjs/event-emitter';
import { SaleCreatedEvent } from '@/Application/Sale/Creator/sale-created.event';

@Injectable()
export class SaleConsumeHandler {
  constructor(private consumer: SaleConsume) {}

  @OnEvent('sale.*')
  handleSaleConsumeEvent(event: SaleCreatedEvent): void {
    this.consumer.dispatch(event.getBooks());
  }
}
