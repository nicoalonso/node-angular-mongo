import { EntityRepositoryStub } from './entity.repository-stub';
import { Editorial } from '@/Domain/Editorial/editorial';
import { EditorialRepository } from '@/Domain/Editorial/editorial.repository';
import { EditorialMother } from '../../../Fixtures/Mothers/editorial.mother';
import { Ref } from '../../../Fixtures/ref';

export class EditorialRepositoryStub
  extends EntityRepositoryStub<Editorial>
  implements EditorialRepository
{
  constructor() {
    super();
  }

  obtainByName(name: string): Promise<Editorial | null> {
    this.queryFilter = name;
    return Promise.resolve(this.read);
  }

  protected makeFixtures(): void {
    const anaya = EditorialMother.anaya();
    this.addFixture(Ref.EditorialAnaya, anaya);
  }
}
