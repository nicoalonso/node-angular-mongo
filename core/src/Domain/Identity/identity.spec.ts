import { Identity } from '@/Domain/Identity/identity';
import { IdEmptyError } from '@/Domain/Identity/Exception/id-empty.error';

class DummyIdentity extends Identity {
  static create(id?: string) {
    const instance = new DummyIdentity();
    instance.initialize(id ?? null);
    return instance;
  }
}

describe('Identity', () => {
  it('should fail when is not valid', () => {
    expect(() => {
      DummyIdentity.create('');
    }).toThrow(IdEmptyError);
  });

  it('should run when is valid', () => {
    const id = 'valid-id';

    const identity = DummyIdentity.create(id);

    expect(identity.getId()).toBe(id);
  });

  it('should run when generate uuid', () => {
    const identity = DummyIdentity.create();

    expect(identity.getId()).toBeDefined();
    expect(identity.getId().length).toBe(36);
  });
});
