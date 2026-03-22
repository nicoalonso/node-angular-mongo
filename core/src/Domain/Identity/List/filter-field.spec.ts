import { FilterField } from '@/Domain/Identity/List/filter-field';
import { FilterType } from '@/Domain/Identity/List/filter-type';
import { ValueKind } from '@/Domain/Identity/List/value-kind';
import { FilterRangeInterval } from '@/Domain/Identity/List/filter-range-interval';
import { FilterRange } from '@/Domain/Identity/List/filter-range';
import { FieldMap } from '@/Domain/Identity/List/field-map';

describe('FilterField', () => {
  it('should run when create', () => {
    const filter = new FilterField('test', 'value1');

    expect(filter.getAlias()).toBe('test');
    expect(filter.getName()).toBe('test');
    expect(filter.getInput()).toBe('value1');
    expect(filter.getValue()).toBe('value1');
    expect(filter.hasValue()).toBeTruthy();
    expect(filter.getType()).toBe(FilterType.Wildcard);
    expect(filter.getKind()).toBe(ValueKind.String);
    expect(filter.isRange()).toBeFalsy();
    expect(filter.isList()).toBeFalsy();
    expect(filter.is('test')).toBeTruthy();
    expect(filter.is('test2')).toBeFalsy();
  });

  it('should has not value when is null', () => {
    const filter = new FilterField('test', '');
    filter.changeValue(null);

    expect(filter.hasValue()).toBeFalsy();
  });

  it('should value when create', () => {
    const filter = new FilterField(
      'test',
      'true',
      FilterType.Match,
      ValueKind.Boolean,
      true,
    );

    expect(filter.getAlias()).toBe('test');
    expect(filter.getName()).toBe('test');
    expect(filter.getInput()).toBe('true');
    expect(filter.getValue()).toBe(true);
    expect(filter.hasValue()).toBeTruthy();
    expect(filter.getType()).toBe(FilterType.Match);
    expect(filter.getKind()).toBe(ValueKind.Boolean);
    expect(filter.isRange()).toBeFalsy();
    expect(filter.isList()).toBeFalsy();
  });

  it('should run when change value', () => {
    const filter = new FilterField('test', '2025-01-01');
    filter.changeValue(
      new Date('2025-01-01'),
      FilterType.Match,
      ValueKind.Date,
    );

    expect(filter.getAlias()).toBe('test');
    expect(filter.getName()).toBe('test');
    expect(filter.getInput()).toBe('2025-01-01');
    expect(filter.getValue()).toEqual(new Date('2025-01-01'));
    expect(filter.hasValue()).toBeTruthy();
    expect(filter.getType()).toBe(FilterType.Match);
    expect(filter.getKind()).toBe(ValueKind.Date);
  });

  it('should none when interval is none', () => {
    const filter = new FilterField('test', '1234');
    filter.range(FilterRangeInterval.None, '5678');

    expect(filter.getValue()).not.toBeInstanceOf(FilterRange);
    expect(filter.getValue()).toBe('1234');
  });

  it('should make when range to', () => {
    const filter = new FilterField('test', '1234', FilterType.Range);
    filter.range(FilterRangeInterval.To, '5678');

    expect(filter.getValue()).toBeInstanceOf(FilterRange);
    expect(filter.isRange()).toBeTruthy();
    expect(filter.hasValue()).toBeTruthy();
    expect((filter.getValue() as FilterRange).hasFrom()).toBeFalsy();
    expect((filter.getValue() as FilterRange).hasTo()).toBeTruthy();
  });

  it('should make when range empty to', () => {
    const filter = new FilterField('test', '', FilterType.Range);
    filter.range(FilterRangeInterval.To, '');

    expect(filter.getValue()).toBeInstanceOf(FilterRange);
    expect(filter.isRange()).toBeTruthy();
    expect(filter.hasValue()).toBeFalsy();
    expect((filter.getValue() as FilterRange).hasValue()).toBeFalsy();
  });

  it('should make when range from', () => {
    const filter = new FilterField('test', '1234', FilterType.Range);
    filter.range(FilterRangeInterval.From, '5678');

    expect(filter.getValue()).toBeInstanceOf(FilterRange);
    expect(filter.isRange()).toBeTruthy();
    expect(filter.hasValue()).toBeTruthy();
    expect((filter.getValue() as FilterRange).hasFrom()).toBeTruthy();
    expect((filter.getValue() as FilterRange).hasTo()).toBeFalsy();
  });

  it('should update when range to', () => {
    const range = new FilterRange('1234', '');
    const filter = new FilterField(
      'test',
      '1234',
      FilterType.Range,
      ValueKind.String,
      range,
    );
    filter.range(FilterRangeInterval.To, '5678');

    expect(filter.getValue()).toBeInstanceOf(FilterRange);
    expect(filter.isRange()).toBeTruthy();
    expect(filter.hasValue()).toBeTruthy();
    expect((filter.getValue() as FilterRange).hasFrom()).toBeTruthy();
    expect((filter.getValue() as FilterRange).hasTo()).toBeTruthy();
  });

  it('should update when range from', () => {
    const range = new FilterRange('', '1234');
    const filter = new FilterField(
      'test',
      '1234',
      FilterType.Range,
      ValueKind.String,
      range,
    );
    filter.range(FilterRangeInterval.From, '5678');

    expect(filter.getValue()).toBeInstanceOf(FilterRange);
    expect((filter.getValue() as FilterRange).hasFrom()).toBeTruthy();
    expect((filter.getValue() as FilterRange).hasTo()).toBeTruthy();
  });

  it('should run when mapped as boolean', () => {
    const filter = new FilterField('test', 'TRUE');
    const fieldMap = new FieldMap('dummy', [
      FilterType.Match,
      ValueKind.Boolean,
    ]);

    filter.mapping(fieldMap);

    expect(filter.getValue()).toBe(true);
    expect(filter.getType()).toBe(FilterType.Match);
    expect(filter.getKind()).toBe(ValueKind.Boolean);
    expect(filter.hasValue()).toBeTruthy();
  });

  it('should run when mapped as boolean as false', () => {
    const filter = new FilterField('test', 'false');
    const fieldMap = new FieldMap('dummy', [
      FilterType.Match,
      ValueKind.Boolean,
    ]);

    filter.mapping(fieldMap);

    expect(filter.getValue()).toBe(false);
    expect(filter.getType()).toBe(FilterType.Match);
    expect(filter.getKind()).toBe(ValueKind.Boolean);
    expect(filter.hasValue()).toBeTruthy();
  });

  it('should run when mapped as boolean with wrong string', () => {
    const filter = new FilterField('test', 'wrong');
    const fieldMap = new FieldMap('dummy', [
      FilterType.Match,
      ValueKind.Boolean,
    ]);

    filter.mapping(fieldMap);

    expect(filter.hasValue()).toBeTruthy();
    expect(filter.getValue()).toBe(false);
    expect(filter.getType()).toBe(FilterType.Match);
    expect(filter.getKind()).toBe(ValueKind.Boolean);
  });

  it('should run when mapped as integer', () => {
    const filter = new FilterField('test', '1234');
    const fieldMap = new FieldMap('dummy', [
      FilterType.Match,
      ValueKind.Integer,
    ]);

    filter.mapping(fieldMap);

    expect(filter.getValue()).toBe(1234);
    expect(filter.getType()).toBe(FilterType.Match);
    expect(filter.getKind()).toBe(ValueKind.Integer);
    expect(filter.hasValue()).toBeTruthy();
  });

  it('should run when mapped as zero integer', () => {
    const filter = new FilterField('test', '0');
    const fieldMap = new FieldMap('dummy', [
      FilterType.Match,
      ValueKind.Integer,
    ]);

    filter.mapping(fieldMap);

    expect(filter.getValue()).toBe(0);
    expect(filter.getType()).toBe(FilterType.Match);
    expect(filter.getKind()).toBe(ValueKind.Integer);
    expect(filter.hasValue()).toBeTruthy();
  });

  it('should run when mapped as date', () => {
    const filter = new FilterField('test', '2025-01-01');
    const fieldMap = new FieldMap('dummy', ValueKind.Date);

    filter.mapping(fieldMap);

    expect(filter.getValue()).toEqual(new Date('2025-01-01'));
    expect(filter.getType()).toBe(FilterType.Wildcard);
    expect(filter.getKind()).toBe(ValueKind.Date);
    expect(filter.hasValue()).toBeTruthy();
  });

  it('should run when mapped as range date', () => {
    const filter = new FilterField('test', '2025-01-01');
    const fieldMap = new FieldMap('dummy', [FilterType.Range, ValueKind.Date]);

    filter.mapping(fieldMap);

    expect(filter.getValue()).toBeInstanceOf(FilterRange);
    expect(filter.getType()).toBe(FilterType.Range);
    expect(filter.getKind()).toBe(ValueKind.Date);
    expect(filter.hasValue()).toBeTruthy();
  });

  it('should run when mapped as date and has range', () => {
    const filter = new FilterField('test', '2025-01-01', FilterType.Range);
    filter.range(FilterRangeInterval.From, '2025-01-01');
    filter.range(FilterRangeInterval.To, '2025-12-31');

    const fieldMap = new FieldMap('dummy', [FilterType.Range, ValueKind.Date]);
    filter.mapping(fieldMap);

    expect(filter.getType()).toBe(FilterType.Range);
    expect(filter.getKind()).toBe(ValueKind.Date);
    expect(filter.hasValue()).toBeTruthy();
    expect(filter.getValue()).toBeInstanceOf(FilterRange);
    expect((filter.getValue() as FilterRange).getFrom()).toEqual(
      new Date('2025-01-01'),
    );
    expect((filter.getValue() as FilterRange).getTo()).toEqual(
      new Date('2026-01-01'),
    );
  });

  it('should run when mapped as list', () => {
    const filter = new FilterField('test', 'value1,value2');
    const fieldMap = new FieldMap('dummy', [FilterType.In]);

    filter.mapping(fieldMap);

    expect(filter.getValue()).toEqual(['value1', 'value2']);
    expect(filter.getType()).toBe(FilterType.In);
    expect(filter.getKind()).toBe(ValueKind.String);
    expect(filter.hasValue()).toBeTruthy();
  });

  it('should run when mapped as integer list', () => {
    const filter = new FilterField('test', '1,2,3');
    const fieldMap = new FieldMap('dummy', [FilterType.In, ValueKind.Integer]);

    filter.mapping(fieldMap);

    expect(filter.getValue()).toEqual([1, 2, 3]);
    expect(filter.getType()).toBe(FilterType.In);
    expect(filter.getKind()).toBe(ValueKind.Integer);
    expect(filter.hasValue()).toBeTruthy();
  });

  it('should run when mapped as float list', () => {
    const filter = new FilterField('test', '1,2,3');
    const fieldMap = new FieldMap('dummy', [FilterType.In, ValueKind.Float]);

    filter.mapping(fieldMap);

    expect(filter.getValue()).toEqual([1, 2, 3]);
    expect(filter.getType()).toBe(FilterType.In);
    expect(filter.getKind()).toBe(ValueKind.Float);
    expect(filter.hasValue()).toBeTruthy();
  });

  it('should run when mapped as boolean list', () => {
    const filter = new FilterField('test', '1,2,3');
    const fieldMap = new FieldMap('dummy', [FilterType.In, ValueKind.Boolean]);

    filter.mapping(fieldMap);

    expect(filter.getValue()).toEqual([true, false, false]);
    expect(filter.getType()).toBe(FilterType.In);
    expect(filter.getKind()).toBe(ValueKind.Boolean);
    expect(filter.hasValue()).toBeTruthy();
  });

  it('should run when mapped as date list', () => {
    const filter = new FilterField('test', '2024-01-01,2025-01-01,invalid');
    const fieldMap = new FieldMap('dummy', [FilterType.In, ValueKind.Date]);

    filter.mapping(fieldMap);

    expect(filter.getValue()).toEqual([
      new Date('2024-01-01'),
      new Date('2025-01-01'),
    ]);
    expect(filter.getType()).toBe(FilterType.In);
    expect(filter.getKind()).toBe(ValueKind.Date);
    expect(filter.hasValue()).toBeTruthy();
  });
});
