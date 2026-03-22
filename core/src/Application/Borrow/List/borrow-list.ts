import { Inject } from '@nestjs/common';
import { FieldMapRecord } from '@/Domain/Identity/List/field-map.list';
import { FilterType } from '@/Domain/Identity/List/filter-type';
import { ValueKind } from '@/Domain/Identity/List/value-kind';
import { FieldOption } from '@/Domain/Identity/List/field-option';
import { Borrow } from '@/Domain/Borrow/borrow';
import { BorrowRepository } from '@/Domain/Borrow/borrow.repository';
import { EntityList } from '@/Application/Identity/List/entity.list';

const borrowMapping: FieldMapRecord = {
  customerId: 'customer.id',
  customer: 'customer.name',
  customerNumber: 'customer.number',
  number: 'number',
  borrowDate: ['borrowDate', FilterType.Range, ValueKind.Date],
  dueDate: ['dueDate', FilterType.Range, ValueKind.Date],
  totalBooks: ['totalBooks', FieldOption.NoFilter],
  returned: ['returned', FilterType.Match, ValueKind.Boolean],
  penalty: ['penalty', FilterType.Match, ValueKind.Boolean],
};

export class BorrowList extends EntityList<Borrow> {
  constructor(@Inject(BorrowRepository) repository: BorrowRepository) {
    super(repository, borrowMapping);
  }
}
