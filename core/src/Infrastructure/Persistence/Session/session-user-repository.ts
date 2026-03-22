import { Inject, Injectable, Scope } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import express from 'express';
import { UserRepository } from '@/Domain/User/user-repository';
import { User } from '@/Domain/User/user';
import { UserNotFoundError } from '@/Domain/User/Exception/user-not-found.error';
import { Session } from 'express-session';

@Injectable({ scope: Scope.REQUEST })
export class SessionUserRepository implements UserRepository {
  private readonly session: Record<string, any>;

  constructor(@Inject(REQUEST) request: express.Request) {
    this.session = request.session;
  }

  obtainUser(): User {
    const { user } = this.session;
    if (!user) {
      throw new UserNotFoundError();
    }

    const validUser = user as User;
    return new User(validUser.name, validUser.displayName, validUser.groups);
  }

  removeUser(): void {
    (this.session as Session).destroy((err) => {
      if (err) {
        console.error('Error destroying session:', err);
      }
    });
  }

  save(user: User): void {
    this.session.username = user.name;
    this.session.user = user;
  }
}
