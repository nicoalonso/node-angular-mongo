import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { UserLogout } from '@/Application/User/Logout/user-logout';

describe('UserLogout', () => {
  let repoUser: UserRepositoryStub;
  let logout: UserLogout;

  beforeEach(() => {
    repoUser = new UserRepositoryStub();
    logout = new UserLogout(repoUser);
  });

  it('should logout', () => {
    logout.dispatch();

    expect(repoUser.removed).toBeTruthy();
  });
});
