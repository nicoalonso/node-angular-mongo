/* istanbul ignore file */
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger('app');

  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();

    const message = this.format(request.url, status, exception.message);
    this.logger.error(message);

    response.status(status).json({
      message: exception.message,
      code: status,
    });
  }

  private format(url: string, status: number, message: string): string {
    const time = new Date().toLocaleString('es');
    return `${time} - ${status} - ${message} - ${url}`;
  }
}
