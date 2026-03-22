import { Entity } from '@/Domain/Identity/entity';
import { NameEmptyError } from '@/Domain/Identity/Exception/name-empty.error';
import { InvalidBirthDateError } from '@/Domain/Author/Exception/invalid-birth-date.error';
import { InvalidDeathDateError } from '@/Domain/Author/Exception/invalid-death-date.error';
import { AuthorDescriptor } from '@/Domain/Author/author-descriptor';

export class Author extends Entity {
  private name: string;
  private realName: string;
  private genres: string;
  private biography: string;
  private nationality: string;
  private birthDate: Date;
  private deathDate: Date | null;
  private photoUrl: string;
  private website: string;

  static create(
    name: string,
    realName: string,
    genres: string,
    biography: string,
    nationality: string,
    birthDate: Date,
    deathDate: Date | null,
    photoUrl: string,
    website: string,
    createdBy: string,
  ): Author {
    Author.check(name, birthDate, deathDate);

    const author = new Author();
    author.name = name;
    author.realName = realName;
    author.genres = genres;
    author.biography = biography;
    author.nationality = nationality;
    author.birthDate = birthDate;
    author.deathDate = deathDate;
    author.photoUrl = photoUrl;
    author.website = website;
    author.init(createdBy);

    return author;
  }

  modify(
    name: string,
    realName: string,
    genres: string,
    biography: string,
    nationality: string,
    birthDate: Date,
    deathDate: Date | null,
    photoUrl: string,
    website: string,
    updatedBy: string,
  ): void {
    Author.check(name, birthDate, deathDate);

    this.name = name;
    this.realName = realName;
    this.genres = genres;
    this.biography = biography;
    this.nationality = nationality;
    this.birthDate = birthDate;
    this.deathDate = deathDate;
    this.photoUrl = photoUrl;
    this.website = website;
    this.updated(updatedBy);
  }

  private static check(
    name: string,
    birthDate: Date,
    deathDate: Date | null,
  ): void {
    if (!name || name.trim() === '') {
      throw new NameEmptyError();
    }

    const todayMidnight = new Date();
    todayMidnight.setHours(0, 0, 0, 0);

    if (birthDate > todayMidnight) {
      throw new InvalidBirthDateError();
    }

    if (null !== deathDate) {
      todayMidnight.setDate(todayMidnight.getDate() + 1);
      if (deathDate > todayMidnight) {
        throw new InvalidDeathDateError('Death date cannot be in the future.');
      }
      if (deathDate < birthDate) {
        throw new InvalidDeathDateError(
          'Death date cannot be before birth date.',
        );
      }
    }
  }

  getDescriptor(): AuthorDescriptor {
    return AuthorDescriptor.create(this.getId(), this.name);
  }

  getName(): string {
    return this.name;
  }

  getRealName(): string {
    return this.realName;
  }

  getGenres(): string {
    return this.genres;
  }

  getBiography(): string {
    return this.biography;
  }

  getNationality(): string {
    return this.nationality;
  }

  getBirthDate(): Date {
    return this.birthDate;
  }

  getDeathDate(): Date | null {
    return this.deathDate;
  }

  getPhotoUrl(): string {
    return this.photoUrl;
  }

  getWebsite(): string {
    return this.website;
  }
}
