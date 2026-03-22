import {
  assertDispatch,
  DomainBusStub,
} from '../../../../test/Doubles/Infrastructure/Bus/domain.bus-stub';
import { SaleConsume } from '@/Application/Sale/Consumer/sale-consume';
import { BookMother } from '../../../../test/Fixtures/Mothers/book.mother';

describe('SaleConsume', () => {
  let bus: DomainBusStub;
  let consumer: SaleConsume;

  beforeEach(() => {
    bus = new DomainBusStub();
    consumer = new SaleConsume(bus);
  });

  it('should dispatch inventory events for each book', () => {
    const books = [BookMother.romeoAndJuliet().getDescriptor()];

    consumer.dispatch(books);

    assertDispatch(bus, 'book.inventory');
  });
});
