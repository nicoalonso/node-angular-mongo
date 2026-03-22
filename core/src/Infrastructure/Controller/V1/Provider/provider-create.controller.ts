import {
  BadRequestException,
  Body,
  Controller,
  InternalServerErrorException,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { ProviderCreate } from '@/Application/Provider/Creator/provider-create';
import { ProviderReadView } from '@/Presentation/V1/Provider/provider-read.view';
import {
  ProviderCreateInput,
  ProviderCreatePayload,
} from '@/Application/Provider/Creator/provider-create.payload';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

@Controller('providers')
@UseGuards(AuthGuard)
export class ProviderCreateController {
  constructor(private creator: ProviderCreate) {}

  @Post()
  async create(
    @Body() body: Partial<ProviderCreateInput>,
  ): Promise<ProviderReadView> {
    try {
      const payload = new ProviderCreatePayload(body);
      const provider = await this.creator.dispatch(payload);

      return new ProviderReadView(provider);
    } catch (e) {
      if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
