import {
  Controller,
  Get,
  InternalServerErrorException,
  NotFoundException,
  Param,
  UseGuards,
} from '@nestjs/common';
import { CustomerRead } from '@/Application/Customer/Reader/customer-read';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { CustomerReadView } from '@/Presentation/V1/Customer/customer-read.view';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

@Controller('customers')
@UseGuards(AuthGuard)
export class CustomerReadController {
  constructor(private reader: CustomerRead) {}

  @Get(':customerId')
  async getCustomer(
    @Param('customerId') customerId: string,
  ): Promise<CustomerReadView> {
    try {
      const customer = await this.reader.dispatch(customerId);
      return new CustomerReadView(customer);
    } catch (e) {
      if (e instanceof NotFoundError) {
        throw new NotFoundException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
