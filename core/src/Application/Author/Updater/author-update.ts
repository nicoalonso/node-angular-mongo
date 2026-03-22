import { Author } from '@/Domain/Author/author';
import { AuthorUpdatePayload } from '@/Application/Author/Updater/author-update.payload';
import { Inject } from '@nestjs/common';
import { AuthorRepository } from '@/Domain/Author/author.repository';
import { AuthorNotFoundError } from '@/Domain/Author/Exception/author-not-found.error';
import { UserRepository } from '@/Domain/User/user-repository';

export class AuthorUpdate {
  constructor(
    @Inject(AuthorRepository) private repoAuthor: AuthorRepository,
    @Inject(UserRepository) private repoUser: UserRepository,
  ) {}

  async dispatch(
    authorId: string,
    payload: AuthorUpdatePayload,
  ): Promise<Author> {
    const author = await this.repoAuthor.obtainById(authorId);
    if (null === author) {
      throw new AuthorNotFoundError();
    }

    const user = this.repoUser.obtainUser();
    author.modify(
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
}
