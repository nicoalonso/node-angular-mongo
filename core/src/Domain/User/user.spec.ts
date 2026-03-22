import { User } from '@/Domain/User/user';

describe('User', () => {
  it('should run when create', () => {
    const user = new User('user-name', 'User Name', ['user']);

    expect(user.name).toBe('user-name');
    expect(user.displayName).toBe('User Name');
    expect(user.groups).toEqual(['user']);
    expect(user.isAdmin()).toBeFalsy();
  });

  it('should run when as admin', () => {
    const user = new User('user-name', 'User Name', ['admin']);

    expect(user.isAdmin()).toBeTruthy();
  });
});
