import { IdEmptyError } from '@/Domain/Identity/Exception/id-empty.error';

export abstract class Identity {
  protected id: string;

  protected initialize(id: string | null = null) {
    if (null !== id) {
      this.isValidId(id);
      this.id = id;
    } else {
      this.id = Identity.makeUuid();
    }
  }

  public static makeUuid(): string {
    return crypto.randomUUID();
  }

  private isValidId(id: string): void {
    if (!id) {
      throw new IdEmptyError();
    }
  }

  getId(): string {
    return this.id;
  }
}
