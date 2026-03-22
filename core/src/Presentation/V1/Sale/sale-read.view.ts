import {
  formatDate,
  formatShortDate,
  Result,
} from '@/Presentation/Identity/result';
import { SaleDecorator } from '@/Application/Sale/Reader/sale-decorator';
import { SaleListViewData } from '@/Presentation/V1/Sale/sale-list.view';

export interface SaleLineData {
  lineId: string;
  book: {
    id: string;
    title: string;
    isbn: string;
  };
  quantity: number;
  price: number;
  discount: number;
  total: number;
}

export interface SaleReadViewData extends SaleListViewData {
  lines: SaleLineData[];
}

export class SaleReadView extends Result<SaleReadViewData> {
  constructor(sale: SaleDecorator) {
    super(SaleReadView.serialize(sale));
  }

  static serialize(this: void, sale: SaleDecorator): SaleReadViewData {
    const lines = sale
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
        price: line.getPrice(),
        discount: line.getDiscount(),
        total: line.getTotal(),
      }));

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
      lines,
      createdBy: sale.getCreatedBy(),
      createdAt: formatDate(sale.getCreatedAt())!,
      updatedBy: sale.getUpdatedBy(),
      updatedAt: formatDate(sale.getUpdatedAt()),
    };
  }
}
