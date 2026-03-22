import { Customer } from '@/Domain/Customer/customer';
import { SaleInvoice } from '@/Domain/Sale/sale-invoice';
import { CustomerMother } from '../../../test/Fixtures/Mothers/customer.mother';
import { SaleInvoiceMother } from '../../../test/Fixtures/Mothers/sale-invoice.mother';
import { Sale } from '@/Domain/Sale/sale';
import { InvalidSaleInvoiceNumberError } from '@/Domain/Sale/Exception/invalid-sale-invoice-number.error';

describe('Sale', () => {
  let customer: Customer;
  let invoice: SaleInvoice;

  beforeEach(() => {
    customer = CustomerMother.johnDoe();
    invoice = SaleInvoiceMother.johnDoeSale1();
  });

  it('should fail when number empty', () => {
    expect(() => {
      Sale.create(customer, '', invoice, 'user-id-1');
    }).toThrow(InvalidSaleInvoiceNumberError);
  });

  it('should run when create', () => {
    const sale = Sale.create(customer, 'F-00001', invoice, 'user-id-1');

    expect(sale.getCustomer()).toEqual(customer.getDescriptor());
    expect(sale.getNumber()).toEqual('F-00001');
    expect(sale.getInvoice()).toEqual(invoice);
  });
});
