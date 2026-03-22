import {
  AuthorCreateInput,
  AuthorCreatePayload,
} from '@/Application/Author/Creator/author-create.payload';
import { FixturePayload } from '../../../../test/Fixtures/fixture-payload';

describe('AuthorCreatePayload', () => {
  let loader: FixturePayload<AuthorCreateInput>;

  beforeEach(() => {
    loader = new FixturePayload<AuthorCreateInput>();
  });

  it('should run when create', () => {
    const data = loader.load('author');

    const payload = new AuthorCreatePayload(data);

    expect(payload.getName()).toBe(data.name);
    expect(payload.getRealName()).toBe(data.realName);
    expect(payload.getGenres()).toBe(data.genres);
    expect(payload.getBiography()).toBe(data.biography);
    expect(payload.getNationality()).toBe(data.nationality);
    expect(payload.getBirthDate().toISOString()).toBe(
      '1564-04-23T00:00:00.000Z',
    );
    expect(payload.getDeathDate()!.toISOString()).toBe(
      '1616-04-23T00:00:00.000Z',
    );
    expect(payload.getPhotoUrl()).toBe(data.photoUrl);
    expect(payload.getWebsite()).toBe(data.website);
  });
});
