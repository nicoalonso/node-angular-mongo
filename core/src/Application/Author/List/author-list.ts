import { Inject } from '@nestjs/common';
import { Author } from '@/Domain/Author/author';
import { AuthorRepository } from '@/Domain/Author/author.repository';
import { FieldMapRecord } from '@/Domain/Identity/List/field-map.list';
import { EntityList } from '@/Application/Identity/List/entity.list';

const authorMapping: FieldMapRecord = {
  name: 'name',
  realName: 'realName',
  nationality: 'nationality',
};

export class AuthorList extends EntityList<Author> {
  constructor(@Inject(AuthorRepository) repository: AuthorRepository) {
    super(repository, authorMapping);
  }
}
