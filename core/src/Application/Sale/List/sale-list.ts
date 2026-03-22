import { Inject } from '@nestjs/common';
import { Sale } from '@/Domain/Sale/sale';
import { SaleRepository } from '@/Domain/Sale/sale.repository';
import { FieldMapRecord } from '@/Domain/Identity/List/field-map.list';
import { FilterType } from '@/Domain/Identity/List/filter-type';
import { ValueKind } from '@/Domain/Identity/List/value-kind';
import { EntityList } from '@/Application/Identity/List/entity.list';

const saleMapping: FieldMapRecord = {
  customer: 'customer.name',
  date: ['invoice.date', FilterType.Range, ValueKind.Date],
  number: 'number',
};

export class SaleList extends EntityList<Sale> {
  constructor(@Inject(SaleRepository) repository: SaleRepository) {
    super(repository, saleMapping);
  }
}
