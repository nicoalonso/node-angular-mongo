import {
  assertDispatch,
  DomainBusStub,
} from '../../../../test/Doubles/Infrastructure/Bus/domain.bus-stub';
import { PurchaseSupply } from '@/Application/Purchase/Supplier/purchase-supply';
import { PurchaseSupplyHandler } from '@/Application/Purchase/Supplier/purchase-supply.handler';
import { PurchaseMother } from '../../../../test/Fixtures/Mothers/purchase.mother';
import { BookMother } from '../../../../test/Fixtures/Mothers/book.mother';
import { PurchaseCreatedEvent } from '@/Application/Purchase/Creator/purchase-create.event';
import { BOOK_INVENTORY_ACTION } from '@/Application/Book/Inventory/book-inventory.event';

describe('PurchaseSupplyHandler', () => {
  let bus: DomainBusStub;
  let handler: PurchaseSupplyHandler;

  beforeEach(() => {
    bus = new DomainBusStub();
    const supplier = new PurchaseSupply(bus);
    handler = new PurchaseSupplyHandler(supplier);
  });

  it('should handle', () => {
    const purchase = PurchaseMother.amazonInv1();
    const book = BookMother.romeoAndJuliet();
    const books = [book.getDescriptor()];

    const event = new PurchaseCreatedEvent(purchase, books);

    handler.handlePurchaseSupplyEvent(event);

    assertDispatch(bus, BOOK_INVENTORY_ACTION);
  });
});
