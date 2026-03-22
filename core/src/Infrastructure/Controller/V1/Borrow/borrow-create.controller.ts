import { BorrowCreate } from '@/Application/Borrow/Creator/borrow-create';
import {
  BadRequestException,
  Body,
  Controller,
  InternalServerErrorException,
  Post,
} from '@nestjs/common';
import {
  BorrowCreateInput,
  BorrowCreatePayload,
} from '@/Application/Borrow/Creator/borrow-create.payload';
import { BorrowListView } from '@/Presentation/V1/Borrow/borrow-list.view';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

@Controller('borrows')
export class BorrowCreateController {
  constructor(private creator: BorrowCreate) {}

  @Post()
  async create(
    @Body() body: Partial<BorrowCreateInput>,
  ): Promise<BorrowListView> {
    try {
      const payload = new BorrowCreatePayload(body);
      const borrow = await this.creator.dispatch(payload);

      return new BorrowListView(borrow);
    } catch (e) {
      if (e instanceof BadRequestError || e instanceof NotFoundError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
