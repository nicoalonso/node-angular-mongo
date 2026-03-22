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
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { CustomerDelete } from '@/Application/Customer/Eraser/customer-delete';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

@Controller('customers')
@UseGuards(AuthGuard)
export class CustomerDeleteController {
  constructor(private eraser: CustomerDelete) {}

  @Delete(':customerId')
  @HttpCode(204)
  async delete(@Param('customerId') customerId: string): Promise<void> {
    try {
      await this.eraser.dispatch(customerId);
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
