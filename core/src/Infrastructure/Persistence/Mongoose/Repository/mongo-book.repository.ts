import { MongoRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo.repository';
import { Book, BookCollection } from '@/Domain/Book/book';
import { BookRepository } from '@/Domain/Book/book.repository';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Collection } from '@/Domain/Identity/collection';

export class MongoBookRepository
  extends MongoRepository<Book>
  implements BookRepository
{
  constructor(@InjectModel('Book') bookModel: Model<Book>) {
    super(bookModel);
  }

  obtainByTitle(title: string): Promise<Book | null> {
    return this.findOneBy({ title });
  }

  async obtainByAuthor(
    authorId: string,
    limit?: number,
  ): Promise<BookCollection> {
    const items = await this.findBy({ 'author.id': authorId }, { limit });
    return new Collection<Book>(items);
  }

  async obtainByEditorial(
    editorialId: string,
    limit?: number,
  ): Promise<BookCollection> {
    const items = await this.findBy({ 'editorial.id': editorialId }, { limit });
    return new Collection<Book>(items);
  }

  protected make(): Book {
    return new Book();
  }
}
