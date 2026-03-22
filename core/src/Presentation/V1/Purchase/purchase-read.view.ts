import {
  formatDate,
  formatShortDate,
  Result,
} from '@/Presentation/Identity/result';
import { PurchaseDecorator } from '@/Application/Purchase/Reader/purchase-decorator';
import { PurchaseListViewData } from '@/Presentation/V1/Purchase/purchase-list.view';

export interface PurchaseLineData {
  lineId: string;
  book: {
    id: string;
    title: string;
    isbn: string;
  };
  quantity: number;
  unitPrice: number;
  discountPercentage: number;
  total: number;
}

export interface PurchaseReadViewData extends PurchaseListViewData {
  lines: PurchaseLineData[];
}

export class PurchaseReadView extends Result<PurchaseReadViewData> {
  constructor(purchase: PurchaseDecorator) {
    super(PurchaseReadView.serialize(purchase));
  }

  static serialize(
    this: void,
    purchase: PurchaseDecorator,
  ): PurchaseReadViewData {
    const lines = purchase
      .getLines()
      .toArray()
      .map((line) => ({
        lineId: line.getId(),
        book: {
          id: line.getBook().getId(),
          title: line.getBook().getTitle(),
          isbn: line.getBook().getIsbn(),
        },
        quantity: line.getQuantity(),
        unitPrice: line.getUnitPrice(),
        discountPercentage: line.getDiscountPercentage(),
        total: line.getTotal(),
      }));

    return {
      id: purchase.getId(),
      provider: {
        id: purchase.getProvider().getId(),
        name: purchase.getProvider().getName(),
      },
      purchasedAt: formatShortDate(purchase.getPurchasedAt())!,
      invoice: {
        number: purchase.getInvoice().getNumber(),
        amount: purchase.getInvoice().getAmount(),
        taxes: purchase.getInvoice().getTaxes(),
        total: purchase.getInvoice().getTotal(),
      },
      lines,
      createdBy: purchase.getCreatedBy(),
      createdAt: formatDate(purchase.getCreatedAt())!,
      updatedBy: purchase.getUpdatedBy(),
      updatedAt: formatDate(purchase.getUpdatedAt()),
    };
  }
}
