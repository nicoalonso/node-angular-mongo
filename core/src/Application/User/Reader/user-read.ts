import { Inject, Injectable } from '@nestjs/common';
import { User } from '@/Domain/User/user';
import { UserRepository } from '@/Domain/User/user-repository';

@Injectable()
export class UserRead {
  constructor(@Inject(UserRepository) private repoUser: UserRepository) {}

  dispatch(): User {
    return this.repoUser.obtainUser();
  }
}
