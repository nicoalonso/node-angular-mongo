import {
  Controller,
  Get,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { UserRead } from '@/Application/User/Reader/user-read';
import { UserView } from '@/Presentation/V1/User/user.view';

@Controller('/login')
@UseGuards(AuthGuard)
export class UserLoginController {
  constructor(private reader: UserRead) {}

  @Get()
  login(): UserView {
    try {
      const user = this.reader.dispatch();
      return new UserView(user);
    } catch (e) {
      throw new UnauthorizedException((e as Error).message);
    }
  }
}
