import { Collection } from '@/Domain/Identity/collection';
import { Book } from '@/Domain/Book/book';
import { BookDescriptor } from '@/Domain/Book/book-descriptor';
import { BookRepository } from '@/Domain/Book/book.repository';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';
import { Provider } from '@/Domain/Provider/provider';
import { ProviderRepository } from '@/Domain/Provider/provider.repository';
import { ProviderNotFoundError } from '@/Domain/Provider/Exception/provider-not-found.error';
import { Purchase } from '@/Domain/Purchase/purchase';
import { PurchaseInvoice } from '@/Domain/Purchase/purchase-invoice';
import { PurchaseLine } from '@/Domain/Purchase/purchase-line';
import { PurchaseLineRepository } from '@/Domain/Purchase/purchase-line.repository';
import { InvalidPurchaseDateError } from '@/Domain/Purchase/Exception/invalid-purchase-date.error';
import { PurchaseCreatePayload } from '@/Application/Purchase/Creator/purchase-create.payload';
import { PurchaseInvoicePayload } from '@/Application/Purchase/Creator/Payload/purchase-invoice.payload';
import { PurchaseLinePayload } from '@/Application/Purchase/Creator/Payload/purchase-line.payload';

export abstract class PurchaseMakeable {
  protected bookCache: Map<string, Book> = new Map();
  protected bookList: Map<string, BookDescriptor> = new Map();

  protected constructor(
    protected repoBook: BookRepository,
    protected repoProvider: ProviderRepository,
    protected repoPurchaseLine: PurchaseLineRepository,
  ) {}

  protected async check(payload: PurchaseCreatePayload): Promise<void> {
    if (null === payload.getPurchasedAt()) {
      throw new InvalidPurchaseDateError('Purchased date is required');
    }

    // Check if the books already exists, to avoid later errors and rollbacks
    for (const line of payload.getLines()) {
      await this.findBook(line.getBookId());
    }
  }

  protected async findProvider(providerId: string): Promise<Provider> {
    const provider = await this.repoProvider.obtainById(providerId);
    if (null === provider) {
      throw new ProviderNotFoundError();
    }

    return provider;
  }

  protected makeInvoice(invoice: PurchaseInvoicePayload): PurchaseInvoice {
    return PurchaseInvoice.create(
      invoice.getNumber(),
      invoice.getAmount(),
      invoice.getTaxes(),
      invoice.getTotal(),
    );
  }

  protected async manageLines(
    purchase: Purchase,
    lines: Collection<PurchaseLinePayload>,
    current?: Collection<PurchaseLine>,
  ): Promise<void> {
    const currentLines = current ?? new Collection<PurchaseLine>();

    for (const line of lines) {
      const book = await this.findBook(line.getBookId());
      this.addBookDescriptor(book.getDescriptor());

      let purchaseLine = currentLines.findFirst(
        (l) => l.getId() === line.getLineId(),
      );
      if (undefined === purchaseLine) {
        purchaseLine = PurchaseLine.create(
          purchase,
          book,
          line.getQuantity(),
          line.getUnitPrice(),
          line.getDiscountPercentage(),
          line.getTotal(),
        );
      } else {
        currentLines.removeElement(purchaseLine);

        purchaseLine.modify(
          book,
          line.getQuantity(),
          line.getUnitPrice(),
          line.getDiscountPercentage(),
          line.getTotal(),
        );
      }

      await this.repoPurchaseLine.save(purchaseLine);
    }

    for (const currentLine of currentLines) {
      this.addBookDescriptor(currentLine.getBook());
      await this.repoPurchaseLine.remove(currentLine.getId());
    }
  }

  protected async findBook(bookId: string): Promise<Book> {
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

  protected addBookDescriptor(descriptor: BookDescriptor): void {
    if (!this.bookList.has(descriptor.getId())) {
      this.bookList.set(descriptor.getId(), descriptor);
    }
  }

  protected getBookList(): BookDescriptor[] {
    return Array.from(this.bookList.values());
  }
}
