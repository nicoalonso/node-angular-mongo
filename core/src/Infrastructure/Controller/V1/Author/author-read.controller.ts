import {
  Controller,
  Get,
  InternalServerErrorException,
  NotFoundException,
  Param,
  UseGuards,
} from '@nestjs/common';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { AuthorRead } from '@/Application/Author/Reader/author-read';
import { AuthorReadView } from '@/Presentation/V1/Author/author-read.view';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';

@Controller('authors')
@UseGuards(AuthGuard)
export class AuthorReadController {
  constructor(private reader: AuthorRead) {}

  @Get(':authorId')
  async getAuthor(
    @Param('authorId') authorId: string,
  ): Promise<AuthorReadView> {
    try {
      const author = await this.reader.dispatch(authorId);
      return new AuthorReadView(author);
    } catch (e) {
      if (e instanceof NotFoundError) {
        throw new NotFoundException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
