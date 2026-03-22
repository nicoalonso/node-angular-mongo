import { BaseMother } from './Base/base-mother';
import { MotherMapping } from './Base/mother-mapping';
import { Author } from '@/Domain/Author/author';

interface AuthorValues {
  name: string;
  realName: string;
  genres: string;
  biography: string;
  nationality: string;
  birthDate: Date;
  deathDate: Date | null;
  photoUrl: string;
  website: string;
  createdBy: string;
}

const SHAKESPEARE = {
  name: 'William Shakespeare',
  realName: 'William Shakespeare',
  genres: 'Tragedy, Comedy, History',
  biography: 'William Shakespeare was an English playwright, poet, and actor.',
  nationality: 'English',
  birthDate: ['1564-04-23', MotherMapping.DATE],
  deathDate: ['1616-04-23', MotherMapping.DATE],
  photoUrl: 'https://example.com/shakespeare.jpg',
  website: 'https://en.wikipedia.org/wiki/William_Shakespeare',
  createdBy: 'test',
};

const CERVANTES = {
  name: 'Miguel de Cervantes',
  realName: 'Miguel de Cervantes Saavedra',
  genres: 'Novel, Drama, Poetry',
  biography:
    'Miguel de Cervantes was a Spanish writer widely regarded as one of the greatest writers in the Spanish language.',
  nationality: 'Spanish',
  birthDate: ['1547-09-29', MotherMapping.DATE],
  deathDate: ['1616-04-22', MotherMapping.DATE],
  photoUrl: 'https://example.com/cervantes.jpg',
  website: 'https://en.wikipedia.org/wiki/Miguel_de_Cervantes',
  createdBy: 'test',
};

type AuthorFixture = typeof SHAKESPEARE;

export class AuthorMother extends BaseMother {
  static shakespeare(this: void, overrides?: Partial<AuthorValues>): Author {
    return AuthorMother.create(SHAKESPEARE, overrides);
  }

  static cervantes(this: void, overrides?: Partial<AuthorValues>): Author {
    return AuthorMother.create(CERVANTES, overrides);
  }

  protected static create(
    values: AuthorFixture,
    overrides?: Partial<AuthorValues>,
  ): Author {
    const fields: AuthorValues = AuthorMother.merge<
      AuthorFixture,
      AuthorValues
    >(values, overrides);

    return Author.create(
      fields.name,
      fields.realName,
      fields.genres,
      fields.biography,
      fields.nationality,
      fields.birthDate,
      fields.deathDate,
      fields.photoUrl,
      fields.website,
      fields.createdBy,
    );
  }
}
