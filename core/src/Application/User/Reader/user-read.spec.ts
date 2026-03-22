import { UserRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/user.repository-stub';
import { UserRead } from '@/Application/User/Reader/user-read';

describe('UserRead', () => {
  let repoUser: UserRepositoryStub;
  let reader: UserRead;

  beforeEach(() => {
    repoUser = new UserRepositoryStub();
    reader = new UserRead(repoUser);
  });

  it('should obtain user', () => {
    const user = reader.dispatch();

    expect(user).toBeDefined();
    expect(user.name).toBe('jdoe@gmail.com');
  });
});
