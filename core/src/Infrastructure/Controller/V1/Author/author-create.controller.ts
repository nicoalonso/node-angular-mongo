import {
  BadRequestException,
  Body,
  Controller,
  InternalServerErrorException,
  Post,
  UseGuards,
} from '@nestjs/common';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { AuthorCreate } from '@/Application/Author/Creator/author-create';
import {
  AuthorCreateInput,
  AuthorCreatePayload,
} from '@/Application/Author/Creator/author-create.payload';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { AuthorReadView } from '@/Presentation/V1/Author/author-read.view';

@Controller('authors')
@UseGuards(AuthGuard)
export class AuthorCreateController {
  constructor(private creator: AuthorCreate) {}

  @Post()
  async create(
    @Body() body: Partial<AuthorCreateInput>,
  ): Promise<AuthorReadView> {
    try {
      const payload = new AuthorCreatePayload(body);
      const author = await this.creator.dispatch(payload);

      return new AuthorReadView(author);
    } catch (e) {
      if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
