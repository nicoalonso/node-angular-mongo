import { Inject } from '@nestjs/common';
import { AuthorRepository } from '@/Domain/Author/author.repository';
import { Author } from '@/Domain/Author/author';
import { AuthorAlreadyExistsError } from '@/Domain/Author/Exception/author-already-exists.error';
import { AuthorCreatePayload } from '@/Application/Author/Creator/author-create.payload';
import { UserRepository } from '@/Domain/User/user-repository';

export class AuthorCreate {
  constructor(
    @Inject(AuthorRepository) private repoAuthor: AuthorRepository,
    @Inject(UserRepository) private repoUser: UserRepository,
  ) {}

  async dispatch(payload: AuthorCreatePayload): Promise<Author> {
    await this.checkAlreadyExists(payload);

    const user = this.repoUser.obtainUser();
    const author = Author.create(
      payload.getName(),
      payload.getRealName(),
      payload.getGenres(),
      payload.getBiography(),
      payload.getNationality(),
      payload.getBirthDate(),
      payload.getDeathDate(),
      payload.getPhotoUrl(),
      payload.getWebsite(),
      user.name,
    );

    await this.repoAuthor.save(author);
    return author;
  }

  private async checkAlreadyExists(
    payload: AuthorCreatePayload,
  ): Promise<void> {
    const author = await this.repoAuthor.obtainByName(payload.getName());
    if (null !== author) {
      throw new AuthorAlreadyExistsError();
    }
  }
}
