import {
  formatDate,
  formatShortDate,
  Result,
} from '@/Presentation/Identity/result';
import { EntityViewData } from '@/Presentation/Identity/entity-view.data';
import { Borrow } from '@/Domain/Borrow/borrow';

export interface BorrowListViewData extends EntityViewData {
  customer: {
    id: string;
    name: string;
    surname: string;
    vatNumber: string;
    number: string;
  };
  number: string;
  borrowDate: string;
  totalBooks: number;
  dueDate: string;
  totalReturnedBooks: number;
  returned: boolean;
  returnedDate: string | null;
  penalty: boolean;
  penaltyAmount: number;
}

export class BorrowListView extends Result<BorrowListViewData> {
  constructor(borrow: Borrow) {
    super(BorrowListView.serialize(borrow));
  }

  static serialize(this: void, borrow: Borrow): BorrowListViewData {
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
      createdBy: borrow.getCreatedBy(),
      createdAt: formatDate(borrow.getCreatedAt())!,
      updatedBy: borrow.getUpdatedBy(),
      updatedAt: formatDate(borrow.getUpdatedAt()),
    };
  }
}
