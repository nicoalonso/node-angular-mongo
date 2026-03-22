import {
  formatDate,
  formatShortDate,
  Result,
} from '@/Presentation/Identity/result';
import { Author } from '@/Domain/Author/author';
import { EntityViewData } from '@/Presentation/Identity/entity-view.data';

export interface AuthorViewData extends EntityViewData {
  name: string;
  realName: string;
  genres: string;
  biography: string;
  nationality: string;
  birthDate: string;
  deathDate: string | null;
  photoUrl: string;
  website: string;
}

export class AuthorReadView extends Result<AuthorViewData> {
  constructor(author: Author) {
    super(AuthorReadView.serialize(author));
  }

  static serialize(this: void, author: Author): AuthorViewData {
    return {
      id: author.getId(),
      name: author.getName(),
      realName: author.getRealName(),
      genres: author.getGenres(),
      biography: author.getBiography(),
      nationality: author.getNationality(),
      birthDate: formatShortDate(author.getBirthDate())!,
      deathDate: formatShortDate(author.getDeathDate()),
      photoUrl: author.getPhotoUrl(),
      website: author.getWebsite(),
      createdBy: author.getCreatedBy(),
      createdAt: formatDate(author.getCreatedAt())!,
      updatedBy: author.getUpdatedBy(),
      updatedAt: formatDate(author.getUpdatedAt()),
    };
  }
}
