import { ListRepository } from '@/Domain/Identity/list.repository';
import { Author } from '@/Domain/Author/author';

export interface AuthorRepository extends ListRepository<Author> {
  obtainByName(name: string): Promise<Author | null>;
}

// istanbul ignore next
export const AuthorRepository = Symbol('AuthorRepository');
