import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { PurchaseSupply } from '@/Application/Purchase/Supplier/purchase-supply';
import { PurchaseCreatedEvent } from '@/Application/Purchase/Creator/purchase-create.event';
import { PurchaseUpdatedEvent } from '@/Application/Purchase/Updater/purchase-updated.event';
import { PurchaseDeletedEvent } from '@/Application/Purchase/Eraser/purchase-deleted.event';

@Injectable()
export class PurchaseSupplyHandler {
  constructor(private supplier: PurchaseSupply) {}

  @OnEvent('purchase.*')
  handlePurchaseSupplyEvent(
    event: PurchaseCreatedEvent | PurchaseUpdatedEvent | PurchaseDeletedEvent,
  ): void {
    this.supplier.dispatch(event.getBooks());
  }
}
