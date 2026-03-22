// istanbul ignore file
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { CustomAuthenticator } from '@/Infrastructure/Security/custom-authenticator';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private auth: CustomAuthenticator) {}

  canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();

    try {
      const result = this.auth.check(request);
      return Promise.resolve(result);
    } catch (e) {
      throw new UnauthorizedException((e as Error).message);
    }
  }
}
