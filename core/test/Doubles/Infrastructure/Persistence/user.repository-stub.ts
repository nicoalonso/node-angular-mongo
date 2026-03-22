import { UserRepository } from '@/Domain/User/user-repository';
import { User } from '@/Domain/User/user';

export class UserRepositoryStub implements UserRepository {
  public user: User;
  public removed: boolean = false;
  public stored: User | null = null;
  //
  public exception: Error | null = null;

  constructor() {
    this.changeUser();
  }

  obtainUser(): User {
    this.throwError();
    return this.user;
  }

  removeUser(): void {
    this.throwError();
    this.removed = true;
  }

  save(user: User): void {
    this.stored = user;
  }

  normalUser(): void {
    this.changeUser('jdoe@gmail.com', 'John Doe', ['user']);
  }

  changeUser(
    name: string = 'jdoe@gmail.com',
    displayName: string = 'John Doe',
    groups: string[] = ['admin'],
  ): void {
    this.user = new User(name, displayName, groups);
  }

  error(exception: Error | string): void {
    if (typeof exception === 'string') {
      this.exception = new Error(exception);
    } else {
      this.exception = exception;
    }
  }

  protected throwError(): void {
    if (this.exception) {
      throw this.exception;
    }
  }
}
