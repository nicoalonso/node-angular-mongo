import { Inject } from '@nestjs/common';
import { Customer } from '@/Domain/Customer/customer';
import { CustomerRepository } from '@/Domain/Customer/customer.repository';
import { FieldMapRecord } from '@/Domain/Identity/List/field-map.list';
import { FilterType } from '@/Domain/Identity/List/filter-type';
import { ValueKind } from '@/Domain/Identity/List/value-kind';
import { EntityList } from '@/Application/Identity/List/entity.list';

const customerMapping: FieldMapRecord = {
  name: 'name',
  surname: 'surname',
  number: 'membership.number',
  active: ['membership.active', FilterType.Match, ValueKind.Boolean],
  city: 'address.city',
  vatNumber: 'vatNumber',
};

export class CustomerList extends EntityList<Customer> {
  constructor(@Inject(CustomerRepository) repository: CustomerRepository) {
    super(repository, customerMapping);
  }
}
