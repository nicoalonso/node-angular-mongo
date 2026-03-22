import { BorrowDecorator } from '@/Application/Borrow/Reader/borrow-decorator';
import {
  formatDate,
  formatShortDate,
  Result,
} from '@/Presentation/Identity/result';
import { BorrowListViewData } from '@/Presentation/V1/Borrow/borrow-list.view';

export interface BorrowLineData {
  lineId: string;
  book: {
    id: string;
    title: string;
    isbn: string;
  };
  returned: boolean;
  returnedDate: string | null;
  penalty: boolean;
  penaltyAmount: number;
}

export interface BorrowReadViewData extends BorrowListViewData {
  lines: BorrowLineData[];
}

export class BorrowReadView extends Result<BorrowReadViewData> {
  constructor(borrow: BorrowDecorator) {
    super(BorrowReadView.serialize(borrow));
  }

  static serialize(this: void, borrow: BorrowDecorator): BorrowReadViewData {
    const lines = borrow
      .getLines()
      .toArray()
      .map((line) => ({
        lineId: line.getId(),
        book: {
          id: line.getBook().getId(),
          title: line.getBook().getTitle(),
          isbn: line.getBook().getIsbn(),
        },
        returned: line.isReturned(),
        returnedDate: formatShortDate(line.getReturnedDate()),
        penalty: line.hasPenalty(),
        penaltyAmount: line.getPenaltyAmount(),
      }));

    return {
      id: borrow.getId(),
      customer: {
        id: borrow.getCustomer().getId(),
        name: borrow.getCustomer().getName(),
        surname: borrow.getCustomer().getSurname(),
        vatNumber: borrow.getCustomer().getVatNumber(),
        number: borrow.getCustomer().getNumber(),
      },
      number: borrow.getNumber(),
      borrowDate: formatShortDate(borrow.getBorrowDate())!,
      totalBooks: borrow.getTotalBooks(),
      dueDate: formatShortDate(borrow.getDueDate())!,
      totalReturnedBooks: borrow.getTotalReturnedBooks(),
      returned: borrow.isReturned(),
      returnedDate: formatShortDate(borrow.getReturnedDate()),
      penalty: borrow.hasPenalty(),
      penaltyAmount: borrow.getPenaltyAmount(),
      lines,
      createdBy: borrow.getCreatedBy(),
      createdAt: formatDate(borrow.getCreatedAt())!,
      updatedBy: borrow.getUpdatedBy(),
      updatedAt: formatDate(borrow.getUpdatedAt()),
    };
  }
}
