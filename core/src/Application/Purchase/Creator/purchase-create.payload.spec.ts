import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';
import {
  PurchaseCreateInput,
  PurchaseCreatePayload,
} from '@/Application/Purchase/Creator/purchase-create.payload';

describe('PurchaseCreatePayload', () => {
  it('should run when create', () => {
    const loader = new FixturePayload<PurchaseCreateInput>();
    const data = loader.load('purchase');

    const payload = new PurchaseCreatePayload(data);

    expect(payload.getProviderId()).toBe(data.providerId);
    expect(payload.getPurchasedAt()).toEqual(new Date(data.purchasedAt));
    expect(payload.getLines().count()).toBe(data.lines.length);

    expect(payload.getInvoice().getNumber()).toBe(data.invoice.number);
    expect(payload.getInvoice().getAmount()).toBe(data.invoice.amount);
    expect(payload.getInvoice().getTaxes()).toBe(data.invoice.taxes);
    expect(payload.getInvoice().getTotal()).toBe(data.invoice.total);

    const line = payload.getLines().first()!;
    expect(line.getBookId()).toBe(data.lines[0].bookId);
    expect(line.getQuantity()).toBe(data.lines[0].quantity);
    expect(line.getUnitPrice()).toBe(data.lines[0].unitPrice);
    expect(line.getDiscountPercentage()).toBe(data.lines[0].discountPercentage);
    expect(line.getTotal()).toBe(data.lines[0].total);
  });
});
