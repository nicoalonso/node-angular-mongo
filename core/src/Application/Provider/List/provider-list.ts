import { Inject } from '@nestjs/common';
import { Provider } from '@/Domain/Provider/provider';
import { ProviderRepository } from '@/Domain/Provider/provider.repository';
import { EntityList } from '@/Application/Identity/List/entity.list';
import { FieldMapRecord } from '@/Domain/Identity/List/field-map.list';

const providerMapping: FieldMapRecord = {
  name: 'name',
  comercialName: 'comercialName',
  vatNumber: 'vatNumber',
  website: 'contact.website',
};

export class ProviderList extends EntityList<Provider> {
  constructor(@Inject(ProviderRepository) repository: ProviderRepository) {
    super(repository, providerMapping);
  }
}
