import { Inject } from '@nestjs/common';
import { Purchase } from '@/Domain/Purchase/purchase';
import { FieldMapRecord } from '@/Domain/Identity/List/field-map.list';
import { FilterType } from '@/Domain/Identity/List/filter-type';
import { ValueKind } from '@/Domain/Identity/List/value-kind';
import { PurchaseRepository } from '@/Domain/Purchase/purchase.repository';
import { EntityList } from '@/Application/Identity/List/entity.list';

const purchaseMapping: FieldMapRecord = {
  provider: 'provider.name',
  purchaseAt: ['purchaseAt', FilterType.Range, ValueKind.Date],
  invoiceNumber: 'invoice.number',
};

export class PurchaseList extends EntityList<Purchase> {
  constructor(@Inject(PurchaseRepository) repository: PurchaseRepository) {
    super(repository, purchaseMapping);
  }
}
