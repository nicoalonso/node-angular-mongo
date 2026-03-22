import { Inject } from '@nestjs/common';
import { Collection } from '@/Domain/Identity/collection';
import { Sale } from '@/Domain/Sale/sale';
import { SaleInvoice } from '@/Domain/Sale/sale-invoice';
import { SaleLine } from '@/Domain/Sale/sale-line';
import { Book } from '@/Domain/Book/book';
import { BookDescriptor } from '@/Domain/Book/book-descriptor';
import { Customer } from '@/Domain/Customer/customer';
import { SequenceType } from '@/Domain/Sequence/sequence-type';
import { SaleRepository } from '@/Domain/Sale/sale.repository';
import { SaleLineRepository } from '@/Domain/Sale/sale-line.repository';
import { CustomerRepository } from '@/Domain/Customer/customer.repository';
import { BookRepository } from '@/Domain/Book/book.repository';
import { SequenceNumberRepository } from '@/Domain/Sequence/sequence-number.repository';
import { UserRepository } from '@/Domain/User/user-repository';
import { DomainBus } from '@/Domain/Bus/domain-bus';
import { InvalidSaleDateError } from '@/Domain/Sale/Exception/invalid-sale-date.error';
import { SaleLinesEmptyError } from '@/Domain/Sale/Exception/sale-lines-empty.error';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';
import { CustomerNotFoundError } from '@/Domain/Customer/Exception/customer-not-found.error';
import { SaleInvoicePayload } from '@/Application/Sale/Creator/Payload/sale-invoice.payload';
import { SaleCreatePayload } from '@/Application/Sale/Creator/sale-create.payload';
import { SaleLinePayload } from '@/Application/Sale/Creator/Payload/sale-line.payload';
import { SaleCreatedEvent } from '@/Application/Sale/Creator/sale-created.event';

export class SaleCreate {
  protected bookCache: Map<string, Book> = new Map();
  protected bookList: Map<string, BookDescriptor> = new Map();

  constructor(
    @Inject(SaleRepository) private repoSale: SaleRepository,
    @Inject(SaleLineRepository) private repoSaleLine: SaleLineRepository,
    @Inject(CustomerRepository) private repoCustomer: CustomerRepository,
    @Inject(BookRepository) private repoBook: BookRepository,
    @Inject(SequenceNumberRepository)
    private repoSequenceNumber: SequenceNumberRepository,
    @Inject(UserRepository) private repoUser: UserRepository,
    @Inject(DomainBus) private bus: DomainBus,
  ) {}

  async dispatch(payload: SaleCreatePayload): Promise<Sale> {
    await this.check(payload);

    const customer = await this.findCustomer(payload.getCustomerId());
    const invoice = this.makeInvoice(payload.getInvoice());
    const user = this.repoUser.obtainUser();

    const number = await this.generateInvoiceNextNumber();

    const sale = Sale.create(customer, number, invoice, user.name);
    await this.repoSale.save(sale);

    await this.manageLines(sale, payload.getLines());

    const books = Array.from(this.bookList.values());
    const event = new SaleCreatedEvent(sale, books);
    this.bus.dispatch(event);

    return sale;
  }

  private async check(payload: SaleCreatePayload): Promise<void> {
    if (null === payload.getInvoice().getDate()) {
      throw new InvalidSaleDateError('Sale date is required');
    }

    if (payload.getLines().isEmpty()) {
      throw new SaleLinesEmptyError();
    }

    // Check if the books already exists, to avoid later errors and rollbacks
    for (const line of payload.getLines()) {
      await this.findBook(line.getBookId());
    }
  }

  private async findCustomer(customerId: string): Promise<Customer> {
    const customer = await this.repoCustomer.obtainById(customerId);
    if (null === customer) {
      throw new CustomerNotFoundError();
    }

    return customer;
  }

  private makeInvoice(invoice: SaleInvoicePayload): SaleInvoice {
    return SaleInvoice.create(
      invoice.getDate()!,
      invoice.getAmount(),
      invoice.getTaxPercentage(),
      invoice.getTaxes(),
      invoice.getTotal(),
    );
  }

  private async generateInvoiceNextNumber(): Promise<string> {
    let sale: Sale | null;
    let number: string;

    do {
      const sequence = await this.repoSequenceNumber.nextNumber(
        SequenceType.Sale,
      );
      number = sequence.format();

      sale = await this.repoSale.obtainByNumber(number);
    } while (null !== sale);

    return number;
  }

  private async manageLines(
    sale: Sale,
    lines: Collection<SaleLinePayload>,
  ): Promise<void> {
    for (const line of lines) {
      const book = await this.findBook(line.getBookId());
      this.addBookDescriptor(book.getDescriptor());

      const saleLine = SaleLine.create(
        sale,
        book,
        line.getQuantity(),
        line.getPrice(),
        line.getDiscount(),
        line.getTotal(),
      );

      await this.repoSaleLine.save(saleLine);
    }
  }

  private async findBook(bookId: string): Promise<Book> {
    if (this.bookCache.has(bookId)) {
      return this.bookCache.get(bookId)!;
    }

    const book = await this.repoBook.obtainById(bookId);
    if (null === book) {
      throw new BookNotFoundError();
    }
    this.bookCache.set(bookId, book);
    return book;
  }

  private addBookDescriptor(descriptor: BookDescriptor): void {
    if (!this.bookList.has(descriptor.getId())) {
      this.bookList.set(descriptor.getId(), descriptor);
    }
  }
}
