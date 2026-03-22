import { Inject } from '@nestjs/common';
import { Editorial } from '@/Domain/Editorial/editorial';
import { EditorialRepository } from '@/Domain/Editorial/editorial.repository';
import { EntityList } from '@/Application/Identity/List/entity.list';
import { FieldMapRecord } from '@/Domain/Identity/List/field-map.list';

const editorialMapping: FieldMapRecord = {
  name: 'name',
  comercialName: 'comercialName',
  website: 'contact.website',
};

export class EditorialList extends EntityList<Editorial> {
  constructor(@Inject(EditorialRepository) repository: EditorialRepository) {
    super(repository, editorialMapping);
  }
}
