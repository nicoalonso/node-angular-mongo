import { EntityRepositoryStub } from './entity.repository-stub';
import { Author } from '@/Domain/Author/author';
import { AuthorRepository } from '@/Domain/Author/author.repository';
import { AuthorMother } from '../../../Fixtures/Mothers/author.mother';
import { Ref } from '../../../Fixtures/ref';

export class AuthorRepositoryStub
  extends EntityRepositoryStub<Author>
  implements AuthorRepository
{
  constructor() {
    super();
  }

  obtainByName(name: string): Promise<Author | null> {
    this.queryFilter = name;
    return Promise.resolve(this.read);
  }

  protected makeFixtures(): void {
    const shakespeare = AuthorMother.shakespeare();
    this.addFixture(Ref.AuthorShakespeare, shakespeare);

    const cervantes = AuthorMother.cervantes();
    this.addFixture(Ref.AuthorCervantes, cervantes);
  }
}
