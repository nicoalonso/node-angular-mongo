import { Inject, Injectable } from '@nestjs/common';
import { UserRepository } from '@/Domain/User/user-repository';

@Injectable()
export class UserLogout {
  constructor(@Inject(UserRepository) private repoUser: UserRepository) {}

  dispatch(): void {
    this.repoUser.removeUser();
  }
}
