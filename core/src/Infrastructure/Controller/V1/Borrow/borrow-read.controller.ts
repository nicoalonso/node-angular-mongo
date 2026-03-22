import {
  Controller,
  Get,
  InternalServerErrorException,
  NotFoundException,
  Param,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { BorrowRead } from '@/Application/Borrow/Reader/borrow-read';
import { BorrowReadView } from '@/Presentation/V1/Borrow/borrow-read.view';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';

@Controller('borrows')
@UseGuards(AuthGuard)
export class BorrowReadController {
  constructor(private reader: BorrowRead) {}

  @Get(':borrowId')
  async read(@Param('borrowId') borrowId: string): Promise<BorrowReadView> {
    try {
      const borrow = await this.reader.dispatch(borrowId);

      return new BorrowReadView(borrow);
    } catch (e) {
      if (e instanceof NotFoundError) {
        throw new NotFoundException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
