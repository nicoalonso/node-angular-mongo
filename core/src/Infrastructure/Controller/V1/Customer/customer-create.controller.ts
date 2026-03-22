import {
  BadRequestException,
  Body,
  Controller,
  InternalServerErrorException,
  Post,
  UseGuards,
} from '@nestjs/common';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { CustomerCreate } from '@/Application/Customer/Creator/customer-create';
import {
  CustomerCreateInput,
  CustomerCreatePayload,
} from '@/Application/Customer/Creator/customer-create.payload';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { CustomerReadView } from '@/Presentation/V1/Customer/customer-read.view';

@Controller('customers')
@UseGuards(AuthGuard)
export class CustomerCreateController {
  constructor(private creator: CustomerCreate) {}

  @Post()
  async create(
    @Body() body: Partial<CustomerCreateInput>,
  ): Promise<CustomerReadView> {
    try {
      const payload = new CustomerCreatePayload(body);
      const customer = await this.creator.dispatch(payload);

      return new CustomerReadView(customer);
    } catch (e) {
      if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
