import { Identity } from '@/Domain/Identity/identity';

export abstract class Entity extends Identity {
  protected createdBy: string;
  protected createdAt: Date;
  protected updatedBy: string | null;
  protected updatedAt: Date | null;

  protected init(createdBy: string, id: string | null = null) {
    this.initialize(id);
    this.createdBy = createdBy;
    this.createdAt = new Date();
    this.updatedBy = null;
    this.updatedAt = null;
  }

  updated(updatedBy: string): void {
    this.updatedBy = updatedBy;
    this.updatedAt = new Date();
  }

  getCreatedBy(): string {
    return this.createdBy;
  }

  getUpdatedBy(): string | null {
    return this.updatedBy;
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }

  getUpdatedAt(): Date | null {
    return this.updatedAt;
  }
}
