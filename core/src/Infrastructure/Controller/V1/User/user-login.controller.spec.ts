import { UserRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { UserRead } from '@/Application/User/Reader/user-read';
import { UserLoginController } from '@/Infrastructure/Controller/V1/User/user-login.controller';
import { UserViewData } from '@/Presentation/V1/User/user.view';
import { UnauthorizedException } from '@nestjs/common';

describe('UserLoginController', () => {
  let repoUser: UserRepositoryStub;
  let controller: UserLoginController;

  beforeEach(() => {
    repoUser = new UserRepositoryStub();
    const reader = new UserRead(repoUser);
    controller = new UserLoginController(reader);
  });

  it('should login', () => {
    const result = controller.login();

    expect(result).toBeDefined();
    expect((result.data as UserViewData).name).toBe('jdoe@gmail.com');
  });

  it('should fail when exception', () => {
    repoUser.error('User not found');

    expect(() => controller.login()).toThrow(UnauthorizedException);
  });
});
