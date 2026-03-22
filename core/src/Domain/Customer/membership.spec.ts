import { Membership } from '@/Domain/Customer/membership';

describe('Membership', () => {
  it('should create', () => {
    const membership = Membership.create('12345');

    expect(membership.getNumber()).toBe('12345');
    expect(membership.isActive()).toBeTruthy();
    expect(membership.getEndedAt()).toBeNull();
  });

  it('should run when disable', () => {
    const membership = Membership.create('12345');

    membership.disable();

    expect(membership.isActive()).toBeFalsy();
    expect(membership.getEndedAt()).toBeInstanceOf(Date);
  });
});
