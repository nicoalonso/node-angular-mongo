import { Field } from '@/Domain/Identity/List/field';
import { FieldMap } from '@/Domain/Identity/List/field-map';

describe('Field', () => {
  it('should run when create', () => {
    const field = new Field('name');

    expect(field.getAlias()).toBe('name');
    expect(field.getName()).toBe('name');
    expect(field.is('name')).toBeTruthy();
  });

  it('should run when create from map', () => {
    const map = new FieldMap('_id', 'id');
    const field = Field.fromMap(map);

    expect(field.getAlias()).toBe('_id');
    expect(field.getName()).toBe('id');
    expect(field.is('name')).toBeFalsy();
  });

  it('should run when mapping', () => {
    const field = new Field('name');
    const map = new FieldMap('_id', 'id');

    field.mapping(map);

    expect(field.getAlias()).toBe('name');
    expect(field.getName()).toBe('id');
  });

  it('should run when lookup', () => {
    const field = new Field('name');

    field.lookup('tag.name');

    expect(field.getAlias()).toBe('name');
    expect(field.getName()).toBe('tag.name');
  });
});
