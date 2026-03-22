import type { LoggerService } from '@nestjs/common';

export class LoggerStub implements LoggerService {
  log = jest.fn();
  error = jest.fn();
  warn = jest.fn();
  debug = jest.fn();
  verbose = jest.fn();
  fatal = jest.fn();
  setLogLevels = jest.fn();
}
