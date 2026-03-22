import { Entity } from '@/Domain/Identity/entity';
import { CustomerDescriptor } from '@/Domain/Customer/customer-descriptor';
import { SaleInvoice } from '@/Domain/Sale/sale-invoice';
import { Customer } from '@/Domain/Customer/customer';
import { InvalidSaleInvoiceNumberError } from '@/Domain/Sale/Exception/invalid-sale-invoice-number.error';
import { Collection } from '@/Domain/Identity/collection';

export class Sale extends Entity {
  private customer: CustomerDescriptor;
  private number: string;
  private invoice: SaleInvoice;

  constructor() {
    super();

    this.customer = new CustomerDescriptor();
    this.invoice = new SaleInvoice();
  }

  static create(
    customer: Customer,
    number: string,
    invoice: SaleInvoice,
    createdBy: string,
  ): Sale {
    Sale.check(number);

    const sale = new Sale();
    sale.customer = customer.getDescriptor();
    sale.number = number;
    sale.invoice = invoice;
    sale.init(createdBy);

    return sale;
  }

  static check(number: string): void {
    if (!number || number.trim() === '') {
      throw new InvalidSaleInvoiceNumberError();
    }
  }

  getCustomer(): CustomerDescriptor {
    return this.customer;
  }

  getNumber(): string {
    return this.number;
  }

  getInvoice(): SaleInvoice {
    return this.invoice;
  }
}

export type SaleCollection = Collection<Sale>;
