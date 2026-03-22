import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { UserLogout } from '@/Application/User/Logout/user-logout';
import { UserLogoutController } from '@/Infrastructure/Controller/V1/User/user-logout.controller';
import { InternalServerErrorException } from '@nestjs/common';

describe('UserLogoutController', () => {
  let repoUser: UserRepositoryStub;
  let controller: UserLogoutController;

  beforeEach(() => {
    repoUser = new UserRepositoryStub();
    const logout = new UserLogout(repoUser);
    controller = new UserLogoutController(logout);
  });

  it('should logout', () => {
    controller.logoutUser();

    expect(repoUser.removed).toBeTruthy();
  });

  it('should error', () => {
    repoUser.error('error');

    expect(() => controller.logoutUser()).toThrow(InternalServerErrorException);
  });
});
