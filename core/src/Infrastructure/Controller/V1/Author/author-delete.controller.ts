import {
  BadRequestException,
  Controller,
  Delete,
  HttpCode,
  InternalServerErrorException,
  NotFoundException,
  Param,
  UseGuards,
} from '@nestjs/common';
import { AuthorDelete } from '@/Application/Author/Eraser/author-delete';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';

@Controller('authors')
@UseGuards(AuthGuard)
export class AuthorDeleteController {
  constructor(private eraser: AuthorDelete) {}

  @Delete(':authorId')
  @HttpCode(204)
  async delete(@Param('authorId') authorId: string): Promise<void> {
    try {
      await this.eraser.dispatch(authorId);
    } catch (e) {
      if (e instanceof NotFoundError) {
        throw new NotFoundException(e.message);
      } else if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
