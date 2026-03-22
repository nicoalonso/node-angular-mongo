import {
  formatDate,
  formatShortDate,
  Result,
} from '@/Presentation/Identity/result';
import { Purchase } from '@/Domain/Purchase/purchase';
import { EntityViewData } from '@/Presentation/Identity/entity-view.data';

export interface PurchaseListViewData extends EntityViewData {
  provider: {
    id: string;
    name: string;
  };
  purchasedAt: string;
  invoice: {
    number: string;
    amount: number;
    taxes: number;
    total: number;
  };
}

export class PurchaseListView extends Result<PurchaseListViewData> {
  constructor(purchase: Purchase) {
    super(PurchaseListView.serialize(purchase));
  }

  static serialize(this: void, purchase: Purchase): PurchaseListViewData {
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
      createdBy: purchase.getCreatedBy(),
      createdAt: formatDate(purchase.getCreatedAt())!,
      updatedBy: purchase.getUpdatedBy(),
      updatedAt: formatDate(purchase.getUpdatedAt()),
    };
  }
}
