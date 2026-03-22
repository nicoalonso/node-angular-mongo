import { User } from '@/Domain/User/user';

export interface UserRepository {
  obtainUser(): User;
  removeUser(): void;
  save(user: User): void;
}

// istanbul ignore next
export const UserRepository = Symbol('UserRepository');
