import {
  Controller,
  Get,
  InternalServerErrorException,
  NotFoundException,
  Param,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { EditorialRead } from '@/Application/Editorial/Reader/editorial-read';
import { EditorialReadView } from '@/Presentation/V1/Editorial/editorial-read.view';

@Controller('editorials')
@UseGuards(AuthGuard)
export class EditorialReadController {
  constructor(private reader: EditorialRead) {}

  @Get(':editorialId')
  async getEditorial(
    @Param('editorialId') editorialId: string,
  ): Promise<EditorialReadView> {
    try {
      const author = await this.reader.dispatch(editorialId);
      return new EditorialReadView(author);
    } catch (e) {
      if (e instanceof NotFoundError) {
        throw new NotFoundException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
