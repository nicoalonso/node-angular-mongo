export class NotFoundError extends Error {
  constructor(message?: string) {
    super(message ?? 'Object not found');
  }
}
