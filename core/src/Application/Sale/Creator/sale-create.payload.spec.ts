import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  SaleCreateInput,
  SaleCreatePayload,
} from '@/Application/Sale/Creator/sale-create.payload';

describe('SaleCreatePayload', () => {
  it('should create', () => {
    const loader = new FixturePayload<SaleCreateInput>();
    const data = loader.load('sale');

    const payload = new SaleCreatePayload(data);

    expect(payload.getCustomerId()).toBe(data.customerId);
    expect(payload.getLines().count()).toBe(data.lines.length);

    const invoice = payload.getInvoice();
    expect(invoice.getDate()).toEqual(new Date(data.invoice.date));
    expect(invoice.getAmount()).toBe(data.invoice.amount);
    expect(invoice.getTaxPercentage()).toBe(data.invoice.taxPercentage);
    expect(invoice.getTaxes()).toBe(data.invoice.taxes);
    expect(invoice.getTotal()).toBe(data.invoice.total);

    const line = payload.getLines().first()!;
    expect(line.getLineId()).toEqual('');
    expect(line.getBookId()).toBe('d6e20876-6f65-5181-a656-b34086d68b4f');
    expect(line.getQuantity()).toBe(2);
    expect(line.getPrice()).toBe(10.0);
    expect(line.getDiscount()).toBe(0.0);
    expect(line.getTotal()).toBe(20.0);
  });
});
