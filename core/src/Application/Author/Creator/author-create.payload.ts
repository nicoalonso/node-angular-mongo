import { Payload } from '@/Domain/Identity/payload';

export interface AuthorCreateInput {
  name: string;
  realName: string;
  genres: string;
  biography: string;
  nationality: string;
  birthDate: Date;
  deathDate: Date | null;
  photoUrl: string;
  website: string;
}

export class AuthorCreatePayload extends Payload {
  protected realName: string;
  protected genres: string;
  protected biography: string;
  protected nationality: string;
  protected birthDate: Date;
  protected deathDate: Date | null;
  protected photoUrl: string;
  protected website: string;

  constructor(payload: Partial<AuthorCreateInput>) {
    super(payload);
    this.realName = this.valet.toString(payload.realName)!;
    this.genres = this.valet.toString(payload.genres)!;
    this.biography = this.valet.toString(payload.biography)!;
    this.nationality = this.valet.toString(payload.nationality)!;
    this.birthDate = this.valet.toDate(payload.birthDate, false)!;
    this.deathDate = this.valet.toDate(payload.deathDate);
    this.photoUrl = this.valet.toString(payload.photoUrl)!;
    this.website = this.valet.toString(payload.website)!;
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
