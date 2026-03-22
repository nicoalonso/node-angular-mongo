export class Membership {
  private number: string;
  private active: boolean;
  private endedAt: Date | null;

  static create(number: string): Membership {
    const membership = new Membership();
    membership.number = number;
    membership.enable();
    return membership;
  }

  enable(): void {
    this.active = true;
    this.endedAt = null;
  }

  disable(): void {
    this.active = false;
    this.endedAt = new Date();
  }

  getNumber(): string {
    return this.number;
  }

  isActive(): boolean {
    return this.active;
  }

  getEndedAt(): Date | null {
    return this.endedAt;
  }
}
