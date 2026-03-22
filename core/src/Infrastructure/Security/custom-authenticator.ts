// istanbul ignore file
import { Inject, Injectable, Logger } from '@nestjs/common';
import { Request } from 'express';
import { UserRepository } from '@/Domain/User/user-repository';
import { User } from '@/Domain/User/user';

@Injectable()
export class CustomAuthenticator {
  private log: Logger;

  constructor(@Inject(UserRepository) private repoUser: UserRepository) {
    this.log = new Logger('auth');
  }

  check(request: Request): boolean {
    const session = request.session as Record<string, any>;

    // Simulate user authentication
    const username = session.username as string;
    if (username) {
      this.log.log('User in session: ' + username);
      return true;
    }

    this.log.log('No user in session, creating a new one');
    const user = new User('john.doe@gmail.com', 'John Doe', ['admin']);
    this.repoUser.save(user);
    return true;
  }
}
