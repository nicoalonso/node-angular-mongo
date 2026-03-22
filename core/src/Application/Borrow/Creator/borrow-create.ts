import { Inject } from '@nestjs/common';
import { Collection } from '@/Domain/Identity/collection';
import { Book } from '@/Domain/Book/book';
import { Borrow } from '@/Domain/Borrow/borrow';
import { BorrowLine } from '@/Domain/Borrow/borrow-line';
import { Customer } from '@/Domain/Customer/customer';
import { SequenceType } from '@/Domain/Sequence/sequence-type';
import { BorrowLinesEmptyError } from '@/Domain/Borrow/Exception/borrow-lines-empty.error';
import { BookNotFoundError } from '@/Domain/Book/Exception/book-not-found.error';
import { BorrowRepository } from '@/Domain/Borrow/borrow.repository';
import { BorrowLineRepository } from '@/Domain/Borrow/borrow-line.repository';
import { CustomerRepository } from '@/Domain/Customer/customer.repository';
import { BookRepository } from '@/Domain/Book/book.repository';
import { SequenceNumberRepository } from '@/Domain/Sequence/sequence-number.repository';
import { UserRepository } from '@/Domain/User/user-repository';
import { BorrowCreatePayload } from '@/Application/Borrow/Creator/borrow-create.payload';
import { BorrowLinePayload } from '@/Application/Borrow/Creator/Payload/borrow-line.payload';
import { CustomerNotFoundError } from '@/Domain/Customer/Exception/customer-not-found.error';

export class BorrowCreate {
  protected bookCache: Map<string, Book> = new Map();

  constructor(
    @Inject(BorrowRepository) private repoBorrow: BorrowRepository,
    @Inject(BorrowLineRepository) private repoBorrowLine: BorrowLineRepository,
    @Inject(CustomerRepository) private repoCustomer: CustomerRepository,
    @Inject(BookRepository) private repoBook: BookRepository,
    @Inject(SequenceNumberRepository)
    private repoSequence: SequenceNumberRepository,
    @Inject(UserRepository) private repoUser: UserRepository,
  ) {}

  async dispatch(payload: BorrowCreatePayload): Promise<Borrow> {
    await this.check(payload);

    const customer = await this.findCustomer(payload.getCustomerId());
    const user = this.repoUser.obtainUser();

    const number = await this.generateBorrowNextNumber();

    const borrow = Borrow.create(
      customer,
      number,
      payload.getLines().count(),
      user.name,
    );
    await this.repoBorrow.save(borrow);

    await this.manageLines(borrow, payload.getLines());

    return borrow;
  }

  async manageLines(
    borrow: Borrow,
    lines: Collection<BorrowLinePayload>,
  ): Promise<void> {
    for (const line of lines) {
      const book = await this.findBook(line.getBookId());
      const borrowLine = BorrowLine.create(borrow, book);
      await this.repoBorrowLine.save(borrowLine);
    }
  }

  private async check(payload: BorrowCreatePayload): Promise<void> {
    if (payload.getLines().isEmpty()) {
      throw new BorrowLinesEmptyError();
    }

    // Checks if the books already exists, to avoid later errors and rollbacks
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

  private async generateBorrowNextNumber(): Promise<string> {
    let borrow: Borrow | null;
    let number: string;

    do {
      const sequence = await this.repoSequence.nextNumber(SequenceType.Borrow);
      number = sequence.format();

      borrow = await this.repoBorrow.obtainByNumber(number);
    } while (null !== borrow);

    return number;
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
}
