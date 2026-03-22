import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  InternalServerErrorException,
  NotFoundException,
  Param,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AuthorUpdate } from '@/Application/Author/Updater/author-update';
import {
  AuthorUpdateInput,
  AuthorUpdatePayload,
} from '@/Application/Author/Updater/author-update.payload';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';

@Controller('authors')
@UseGuards(AuthGuard)
export class AuthorUpdateController {
  constructor(private updater: AuthorUpdate) {}

  @Put(':authorId')
  @HttpCode(204)
  async update(
    @Param('authorId') authorId: string,
    @Body() body: Partial<AuthorUpdateInput>,
  ): Promise<void> {
    try {
      const payload = new AuthorUpdatePayload(body);
      await this.updater.dispatch(authorId, payload);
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
