import { FieldMapList } from '@/Domain/Identity/List/field-map.list';
import { Field } from '@/Domain/Identity/List/field';
import { FieldOption } from '@/Domain/Identity/List/field-option';
import { FilterField } from '@/Domain/Identity/List/filter-field';
import { FilterType } from '@/Domain/Identity/List/filter-type';
import { ValueKind } from '@/Domain/Identity/List/value-kind';
import { FilterRange } from '@/Domain/Identity/List/filter-range';

describe('FieldMapList', () => {
  it('should can not select when alias not found', () => {
    const fieldMap = { name: 'name' };
    const map = new FieldMapList(fieldMap);
    const field = new Field('test');

    expect(map.canSelect(field)).toBeFalsy();
  });

  it('should can not select when alias found and disable select', () => {
    const fieldMap = { name: ['name', FieldOption.NoSelect] };
    const map = new FieldMapList(fieldMap);
    const field = new Field('name');

    expect(map.canSelect(field)).toBeFalsy();
  });

  it('should can select and update field name when alias found', () => {
    const fieldMap = { name: 'fieldName' };
    const map = new FieldMapList(fieldMap);
    const field = new Field('name');

    expect(map.canSelect(field)).toBeTruthy();
    expect(field.getAlias()).toBe('name');
    expect(field.getName()).toBe('fieldName');
  });

  it('should can not filter when alias not found', () => {
    const fieldMap = { name: 'name' };
    const map = new FieldMapList(fieldMap);
    const filter = new FilterField('test', 'value1');

    expect(map.canFilter(filter)).toBeFalsy();
  });

  it('should can not filter when alias found and disable filter', () => {
    const fieldMap = { name: ['name', FieldOption.NoFilter] };
    const map = new FieldMapList(fieldMap);
    const filter = new FilterField('name', 'value1');

    expect(map.canFilter(filter)).toBeFalsy();
  });

  it('should can filter when alias found', () => {
    const fieldMap = { name: 'name' };
    const map = new FieldMapList(fieldMap);
    const filter = new FilterField('name', 'value1');

    expect(map.canFilter(filter)).toBeTruthy();
  });

  it('should can filter and update field name whe alias found', () => {
    const fieldMap = { name: 'fieldName' };
    const map = new FieldMapList(fieldMap);
    const filter = new FilterField('name', 'value1');

    expect(map.canFilter(filter)).toBeTruthy();
    expect(filter.getAlias()).toBe('name');
    expect(filter.getName()).toBe('fieldName');
  });

  it('should can filter and update filter type when alias found', () => {
    const fieldMap = { date: ['createdAt', FilterType.Range, ValueKind.Date] };
    const map = new FieldMapList(fieldMap);
    const filter = new FilterField('date', '2025-01-01');

    expect(map.canFilter(filter)).toBeTruthy();
    expect(filter.getAlias()).toBe('date');
    expect(filter.getName()).toBe('createdAt');
    expect(filter.getType()).toBe(FilterType.Range);
    expect(filter.getKind()).toBe(ValueKind.Date);
    expect(filter.getValue()).toBeInstanceOf(FilterRange);
  });

  it('should can not sort when alias not found', () => {
    const fieldMap = { name: 'name' };
    const map = new FieldMapList(fieldMap);
    const field = new Field('test');

    expect(map.canSort(field)).toBeFalsy();
  });

  it('should can not sort when alias not found and disable sort', () => {
    const fieldMap = { name: ['name', FieldOption.NoSort] };
    const map = new FieldMapList(fieldMap);
    const field = new Field('name');

    expect(map.canSort(field)).toBeFalsy();
  });

  it('should can sort when alias found', () => {
    const fieldMap = { name: 'name' };
    const map = new FieldMapList(fieldMap);
    const field = new Field('name');

    expect(map.canSort(field)).toBeTruthy();
  });

  it('should can sort and update field name when alias found', () => {
    const fieldMap = { name: 'fieldName' };
    const map = new FieldMapList(fieldMap);
    const field = new Field('name');

    expect(map.canSort(field)).toBeTruthy();
    expect(field.getAlias()).toBe('name');
    expect(field.getName()).toBe('fieldName');
  });
});
