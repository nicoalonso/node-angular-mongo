import { User } from '@/Domain/User/user';
import { Result } from '@/Presentation/Identity/result';

export interface UserViewData {
  name: string;
  displayName: string;
  groups: string[];
}

export class UserView extends Result<UserViewData> {
  constructor(user: User) {
    super(UserView.serialize(user));
  }

  static serialize(this: void, user: User): UserViewData {
    return {
      name: user.name,
      displayName: user.displayName,
      groups: user.groups,
    };
  }
}
