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
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { EditorialUpdate } from '@/Application/Editorial/Updater/editorial-update';
import {
  EditorialUpdateInput,
  EditorialUpdatePayload,
} from '@/Application/Editorial/Updater/editorial-update.payload';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

@Controller('editorials')
@UseGuards(AuthGuard)
export class EditorialUpdateController {
  constructor(private updater: EditorialUpdate) {}

  @Put(':editorialId')
  @HttpCode(204)
  async update(
    @Param('editorialId') editorialId: string,
    @Body() body: Partial<EditorialUpdateInput>,
  ): Promise<void> {
    try {
      const payload = new EditorialUpdatePayload(body);
      await this.updater.dispatch(editorialId, payload);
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
