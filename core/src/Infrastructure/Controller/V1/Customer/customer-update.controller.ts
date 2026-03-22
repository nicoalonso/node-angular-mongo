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
import { CustomerUpdate } from '@/Application/Customer/Updater/customer-update';
import {
  CustomerUpdateInput,
  CustomerUpdatePayload,
} from '@/Application/Customer/Updater/customer-update.payload';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

@Controller('customers')
@UseGuards(AuthGuard)
export class CustomerUpdateController {
  constructor(private updater: CustomerUpdate) {}

  @Put(':customerId')
  @HttpCode(204)
  async update(
    @Param('customerId') customerId: string,
    @Body() body: Partial<CustomerUpdateInput>,
  ): Promise<void> {
    try {
      const payload = new CustomerUpdatePayload(body);
      await this.updater.dispatch(customerId, payload);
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
