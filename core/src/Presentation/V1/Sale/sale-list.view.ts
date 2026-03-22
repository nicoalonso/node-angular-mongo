import {
  formatDate,
  formatShortDate,
  Result,
} from '@/Presentation/Identity/result';
import { Sale } from '@/Domain/Sale/sale';
import { EntityViewData } from '@/Presentation/Identity/entity-view.data';

export interface SaleListViewData extends EntityViewData {
  customer: {
    id: string;
    name: string;
    surname: string;
    vatNumber: string;
    number: string;
  };
  number: string;
  invoice: {
    date: string;
    amount: number;
    taxPercentage: number;
    taxes: number;
    total: number;
  };
}

export class SaleListView extends Result<SaleListViewData> {
  constructor(sale: Sale) {
    super(SaleListView.serialize(sale));
  }

  static serialize(this: void, sale: Sale): SaleListViewData {
    return {
      id: sale.getId(),
      customer: {
        id: sale.getCustomer().getId(),
        name: sale.getCustomer().getName(),
        surname: sale.getCustomer().getSurname(),
        vatNumber: sale.getCustomer().getVatNumber(),
        number: sale.getCustomer().getNumber(),
      },
      number: sale.getNumber(),
      invoice: {
        date: formatShortDate(sale.getInvoice().getDate())!,
        amount: sale.getInvoice().getAmount(),
        taxPercentage: sale.getInvoice().getTaxPercentage(),
        taxes: sale.getInvoice().getTaxes(),
        total: sale.getInvoice().getTotal(),
      },
      createdBy: sale.getCreatedBy(),
      createdAt: formatDate(sale.getCreatedAt())!,
      updatedBy: sale.getUpdatedBy(),
      updatedAt: formatDate(sale.getUpdatedAt()),
    };
  }
}
