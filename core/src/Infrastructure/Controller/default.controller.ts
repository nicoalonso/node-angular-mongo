import { Controller, Get } from '@nestjs/common';
import { Result } from '@/Presentation/Identity/result';

@Controller()
export class DefaultController {
  @Get()
  getIndex(): Result {
    return Result.success();
  }
}
