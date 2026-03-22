import { SortField } from '@/Domain/Identity/List/sort-field';
import { FieldMap } from '@/Domain/Identity/List/field-map';

describe('SortField', () => {
  it('should run when create', () => {
    const sort = new SortField('name');

    expect(sort.getName()).toBe('name');
    expect(sort.isAscending()).toBeTruthy();
    expect(sort.getDirection()).toBe('asc');
  });

  it('should valid when create from string without direction', () => {
    const sort = SortField.fromString('name');

    expect(sort.getName()).toBe('name');
    expect(sort.isAscending()).toBeTruthy();
    expect(sort.getDirection()).toBe('asc');
  });

  it('should asc when create from string with asc direction', () => {
    const sort = SortField.fromString('+name');

    expect(sort.getName()).toBe('name');
    expect(sort.isAscending()).toBeTruthy();
    expect(sort.getDirection()).toBe('asc');
  });

  it('should desc when create from string with desc direction', () => {
    const sort = SortField.fromString('-name');

    expect(sort.getName()).toBe('name');
    expect(sort.isAscending()).toBeFalsy();
    expect(sort.getDirection()).toBe('desc');
  });

  it('should update name when update by map', () => {
    const sort = new SortField('name');
    const fieldMap = new FieldMap('test', 'dummy');

    sort.mapping(fieldMap);

    expect(sort.getName()).toBe('dummy');
  });
});
