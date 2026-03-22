import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  InternalServerErrorException,
  NotFoundException,
  Param,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { BorrowCheckin } from '@/Application/Borrow/CheckIn/borrow-checkin';
import {
  BorrowCheckinInput,
  BorrowCheckinPayload,
} from '@/Application/Borrow/CheckIn/borrow-checkin.payload';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';
import { NotFoundError } from '@/Domain/Identity/Exception/not-found.error';
import { BorrowNotFoundError } from '@/Domain/Borrow/Exception/borrow-not-found.error';

@Controller('borrows')
@UseGuards(AuthGuard)
export class BorrowCheckinController {
  constructor(private checker: BorrowCheckin) {}

  @Patch(':borrowId')
  @HttpCode(204)
  async checkin(
    @Param('borrowId') borrowId: string,
    @Body() body: Partial<BorrowCheckinInput>,
  ): Promise<void> {
    try {
      const payload = new BorrowCheckinPayload(body);
      await this.checker.dispatch(borrowId, payload);
    } catch (e) {
      if (e instanceof BorrowNotFoundError) {
        throw new NotFoundException(e.message);
      } else if (e instanceof BadRequestError || e instanceof NotFoundError) {
        // istanbul ignore next
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
