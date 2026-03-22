import {
  assertDispatch,
  DomainBusStub,
} from '../../../../test/Doubles/Infrastructure/Bus/domain.bus-stub';
import { SaleConsume } from '@/Application/Sale/Consumer/sale-consume';
import { SaleConsumeHandler } from '@/Application/Sale/Consumer/sale-consume.handler';
import { SaleMother } from '../../../../test/Fixtures/Mothers/sale.mother';
import { BookMother } from '../../../../test/Fixtures/Mothers/book.mother';
import { SaleCreatedEvent } from '@/Application/Sale/Creator/sale-created.event';

describe('SaleConsumeHandler', () => {
  let bus: DomainBusStub;
  let handler: SaleConsumeHandler;

  beforeEach(() => {
    bus = new DomainBusStub();
    const consumer = new SaleConsume(bus);
    handler = new SaleConsumeHandler(consumer);
  });

  it('should handle', () => {
    const sale = SaleMother.johnDoeSale1();
    const books = [BookMother.romeoAndJuliet().getDescriptor()];

    const event = new SaleCreatedEvent(sale, books);

    handler.handleSaleConsumeEvent(event);

    assertDispatch(bus, 'book.inventory');
  });
});
