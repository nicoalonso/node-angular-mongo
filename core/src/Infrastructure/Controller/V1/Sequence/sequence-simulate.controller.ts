import {
  BadRequestException,
  Controller,
  Get,
  InternalServerErrorException,
  Param,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { SequenceSimulate } from '@/Application/Sequence/Simulator/sequence-simulate';
import { Result } from '@/Presentation/Identity/result';
import { BadRequestError } from '@/Domain/Identity/Exception/bad-request.error';

@Controller('sequences')
@UseGuards(AuthGuard)
export class SequenceSimulateController {
  constructor(private simulator: SequenceSimulate) {}

  @Get(':type/simulate')
  async simulate(@Param('type') type: string): Promise<Result> {
    try {
      const number = await this.simulator.dispatch(type);
      return Result.success({ number: number.format() });
    } catch (e) {
      if (e instanceof BadRequestError) {
        throw new BadRequestException(e.message);
      } else {
        throw new InternalServerErrorException((e as Error).message);
      }
    }
  }
}
