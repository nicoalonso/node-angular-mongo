import {
  BadRequestException,
  Body,
  Controller,
  InternalServerErrorException,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { EditorialCreate } from '@/Application/Editorial/Creator/editorial-create';
import { EditorialReadView } from '@/Presentation/V1/Editorial/editorial-read.view';
import {
  EditorialCreateInput,
  EditorialCreatePayload,
} from '@/Application/Editorial/Creator/editorial-create.payload';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

@Controller('editorials')
@UseGuards(AuthGuard)
export class EditorialCreateController {
  constructor(private creator: EditorialCreate) {}

  @Post()
  async create(
    @Body() body: Partial<EditorialCreateInput>,
  ): Promise<EditorialReadView> {
    try {
      const payload = new EditorialCreatePayload(body);
      const editorial = await this.creator.dispatch(payload);

      return new EditorialReadView(editorial);
    } catch (e) {
      if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
