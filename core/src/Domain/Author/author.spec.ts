import { Author } from '@/Domain/Author/author';
import { NameEmptyError } from '@/Domain/Identity/Exception/name-empty.error';
import { InvalidBirthDateError } from '@/Domain/Author/Exception/invalid-birth-date.error';
import { InvalidDeathDateError } from '@/Domain/Author/Exception/invalid-death-date.error';

describe('Author', () => {
  it('should fail when name is empty', () => {
    expect(() => {
      Author.create(
        '',
        'William Shakespeare',
        'Tragedy, Comedy, History',
        'William Shakespeare was an English playwright, poet, and actor.',
        'English',
        new Date('1564-04-23'),
        new Date('1616-04-23'),
        'https://example.com/shakespeare.jpg',
        'https://en.wikipedia.org/wiki/William_Shakespeare',
        'test',
      );
    }).toThrow(NameEmptyError);
  });

  it('should fail when invalid birth date', () => {
    const birthDate = new Date();
    birthDate.setDate(birthDate.getDate() + 1);

    expect(() => {
      Author.create(
        'William Shakespeare',
        'William Shakespeare',
        'Tragedy, Comedy, History',
        'William Shakespeare was an English playwright, poet, and actor.',
        'English',
        birthDate,
        new Date('1616-04-23'),
        'https://example.com/shakespeare.jpg',
        'https://en.wikipedia.org/wiki/William_Shakespeare',
        'test',
      );
    }).toThrow(InvalidBirthDateError);
  });

  it('should fail when invalid death date', () => {
    const deathDate = new Date();
    deathDate.setDate(deathDate.getDate() + 1);

    expect(() => {
      Author.create(
        'William Shakespeare',
        'William Shakespeare',
        'Tragedy, Comedy, History',
        'William Shakespeare was an English playwright, poet, and actor.',
        'English',
        new Date('1564-04-23'),
        deathDate,
        'https://example.com/shakespeare.jpg',
        'https://en.wikipedia.org/wiki/William_Shakespeare',
        'test',
      );
    }).toThrow(InvalidDeathDateError);
  });

  it('should fail when invalid death date before birth date', () => {
    expect(() => {
      Author.create(
        'William Shakespeare',
        'William Shakespeare',
        'Tragedy, Comedy, History',
        'William Shakespeare was an English playwright, poet, and actor.',
        'English',
        new Date('1616-04-23'),
        new Date('1564-04-23'),
        'https://example.com/shakespeare.jpg',
        'https://en.wikipedia.org/wiki/William_Shakespeare',
        'test',
      );
    }).toThrow(InvalidDeathDateError);
  });

  it('should run when create', () => {
    const author = Author.create(
      'William Shakespeare',
      'William Shakespeare',
      'Tragedy, Comedy, History',
      'William Shakespeare was an English playwright, poet, and actor.',
      'English',
      new Date('1564-04-23'),
      new Date('1616-04-23'),
      'https://example.com/shakespeare.jpg',
      'https://en.wikipedia.org/wiki/William_Shakespeare',
      'test',
    );

    expect(author.getId()).not.toBeUndefined();
    expect(author.getName()).toBe('William Shakespeare');
    expect(author.getRealName()).toBe('William Shakespeare');
    expect(author.getGenres()).toBe('Tragedy, Comedy, History');
    expect(author.getBiography()).toBe(
      'William Shakespeare was an English playwright, poet, and actor.',
    );
    expect(author.getNationality()).toBe('English');
    expect(author.getBirthDate()).toEqual(new Date('1564-04-23'));
    expect(author.getDeathDate()).toEqual(new Date('1616-04-23'));
    expect(author.getPhotoUrl()).toBe('https://example.com/shakespeare.jpg');
    expect(author.getWebsite()).toBe(
      'https://en.wikipedia.org/wiki/William_Shakespeare',
    );
  });

  it('should run when get descriptor', () => {
    const author = Author.create(
      'William Shakespeare',
      'William Shakespeare',
      'Tragedy, Comedy, History',
      'William Shakespeare was an English playwright, poet, and actor.',
      'English',
      new Date('1564-04-23'),
      new Date('1616-04-23'),
      'https://example.com/shakespeare.jpg',
      'https://en.wikipedia.org/wiki/William_Shakespeare',
      'test',
    );
    const descriptor = author.getDescriptor();

    expect(descriptor.getId()).toBe(author.getId());
    expect(descriptor.getName()).toBe('William Shakespeare');
  });

  it('should run when modify', () => {
    const author = Author.create(
      'William Shakespeare',
      'William Shakespeare',
      'Tragedy, Comedy, History',
      'William Shakespeare was an English playwright, poet, and actor.',
      'English',
      new Date('1564-04-23'),
      new Date('1616-04-23'),
      'https://example.com/shakespeare.jpg',
      'https://en.wikipedia.org/wiki/William_Shakespeare',
      'test',
    );

    author.modify(
      'W. Shakespeare',
      'William Shakespeare',
      'Tragedy, Comedy, History',
      'William Shakespeare was an English playwright, poet, and actor.',
      'English',
      new Date('1564-04-23'),
      new Date('1616-04-23'),
      'https://example.com/shakespeare.jpg',
      'https://en.wikipedia.org/wiki/William_Shakespeare',
      'test',
    );

    expect(author.getName()).toBe('W. Shakespeare');
  });
});
