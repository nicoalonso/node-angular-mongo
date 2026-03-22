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
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { EditorialDelete } from '@/Application/Editorial/Eraser/editorial-delete';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';

@Controller('editorials')
@UseGuards(AuthGuard)
export class EditorialDeleteController {
  constructor(private eraser: EditorialDelete) {}

  @Delete(':editorialId')
  @HttpCode(204)
  async delete(@Param('editorialId') editorialId: string): Promise<void> {
    try {
      await this.eraser.dispatch(editorialId);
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
