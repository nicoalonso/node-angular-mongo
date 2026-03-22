import { Payload } from '@/Domain/Identity/payload';

describe('Payload', () => {
  it('should run when create', () => {
    const payload = new Payload({ name: 'John Doe' });

    expect(payload.getName()).toBe('John Doe');
  });
});
