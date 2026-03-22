import {
  assertDispatch,
  DomainBusStub,
} from '../../../../test/Doubles/Infrastructure/Bus/domain.bus-stub';
import { PurchaseSupply } from '@/Application/Purchase/Supplier/purchase-supply';
import { BookMother } from '../../../../test/Fixtures/Mothers/book.mother';
import { BOOK_INVENTORY_ACTION } from '@/Application/Book/Inventory/book-inventory.event';

describe('PurchaseSupply', () => {
  let bus: DomainBusStub;
  let supplier: PurchaseSupply;

  beforeEach(() => {
    bus = new DomainBusStub();
    supplier = new PurchaseSupply(bus);
  });

  it('should dispatch inventory events for each book', () => {
    const books = [BookMother.romeoAndJuliet().getDescriptor()];

    supplier.dispatch(books);

    assertDispatch(bus, BOOK_INVENTORY_ACTION);
  });
});
