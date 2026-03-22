import { Entity } from '@/Domain/Identity/entity';

class DummyEntity extends Entity {
  static create(createdBy: string, id: string | null = null): DummyEntity {
    const entity = new DummyEntity();
    entity.init(createdBy, id);
    return entity;
  }
}

describe('Entity', () => {
  it('should run when create', () => {
    const entity = DummyEntity.create('user1');

    expect(entity.getCreatedBy()).toBe('user1');
    expect(entity.getCreatedAt()).toBeInstanceOf(Date);
    expect(entity.getUpdatedBy()).toBeNull();
    expect(entity.getUpdatedAt()).toBeNull();
  });

  it('should run when updated', () => {
    const entity = DummyEntity.create('user1');
    entity.updated('user2');

    expect(entity.getUpdatedBy()).toBe('user2');
    expect(entity.getUpdatedAt()).toBeInstanceOf(Date);
  });
});
