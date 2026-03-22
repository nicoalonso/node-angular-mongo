import {
  Controller,
  Get,
  HttpCode,
  InternalServerErrorException,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@/Infrastructure/Guard/auth.guard';
import { UserLogout } from '@/Application/User/Logout/user-logout';

@Controller('/logout')
@UseGuards(AuthGuard)
export class UserLogoutController {
  constructor(private logout: UserLogout) {}

  @Get()
  @HttpCode(204)
  logoutUser(): void {
    try {
      this.logout.dispatch();
    } catch (e) {
      throw new InternalServerErrorException((e as Error).message);
    }
  }
}
