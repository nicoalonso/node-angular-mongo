import { Inject } from '@nestjs/common';
import { Author } from '@/Domain/Author/author';
import { AuthorRepository } from '@/Domain/Author/author.repository';
import { AuthorNotFoundError } from '@/Domain/Author/Exception/author-not-found.error';

export class AuthorRead {
  constructor(@Inject(AuthorRepository) private repoAuthor: AuthorRepository) {}

  async dispatch(authorId: string): Promise<Author> {
    const author = await this.repoAuthor.obtainById(authorId);
    if (null === author) {
      throw new AuthorNotFoundError();
    }

    return author;
  }
}
