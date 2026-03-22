import { FilterRange } from '@/Domain/Identity/List/filter-range';
import { ValueKind } from '@/Domain/Identity/List/value-kind';

describe('FilterRange', () => {
  it('should run when create empty', () => {
    const filterRange = new FilterRange();

    expect(filterRange.hasValue()).toBeFalsy();
    expect(filterRange.hasFrom()).toBeFalsy();
    expect(filterRange.hasTo()).toBeFalsy();
    expect(filterRange.getKind()).toBe(ValueKind.String);
  });

  it('should has value when only has one value', () => {
    const filterRange = new FilterRange('', '2020-01-01');

    expect(filterRange.hasValue()).toBeTruthy();
    expect(filterRange.hasTo()).toBeTruthy();
    expect(filterRange.hasFrom()).toBeFalsy();
  });

  it('should empty when empty and parse as date', () => {
    const filterRange = new FilterRange();

    filterRange.parse(ValueKind.Date);

    expect(filterRange.hasValue()).toBeFalsy();
    expect(filterRange.hasFrom()).toBeFalsy();
    expect(filterRange.hasTo()).toBeFalsy();
    expect(filterRange.getKind()).toBe(ValueKind.Date);
  });

  it('should run when create with values', () => {
    const range = new FilterRange('10', '50');

    expect(range.hasValue()).toBeTruthy();
    expect(range.hasFrom()).toBeTruthy();
    expect(range.hasTo()).toBeTruthy();
    expect(range.getKind()).toBe(ValueKind.String);
    expect(range.getFrom()).toBe('10');
    expect(range.getTo()).toBe('50');
  });

  it('should run when parse as integer', () => {
    const range = new FilterRange('10', '50');

    range.parse(ValueKind.Integer);

    expect(range.hasValue()).toBeTruthy();
    expect(range.hasFrom()).toBeTruthy();
    expect(range.hasTo()).toBeTruthy();
    expect(range.getKind()).toBe(ValueKind.Integer);
    expect(range.getFrom()).toBe(10);
    expect(range.getTo()).toBe(50);
  });

  it('should run when parse as float', () => {
    const range = new FilterRange('10.5', '50.5');

    range.parse(ValueKind.Float);

    expect(range.hasValue()).toBeTruthy();
    expect(range.hasFrom()).toBeTruthy();
    expect(range.hasTo()).toBeTruthy();
    expect(range.getKind()).toBe(ValueKind.Float);
    expect(range.getFrom()).toBe(10.5);
    expect(range.getTo()).toBe(50.5);
  });

  it('should run when parse as date', () => {
    const range = new FilterRange('2020-01-01', '2020-01-31');

    range.parse(ValueKind.Date);

    expect(range.hasValue()).toBeTruthy();
    expect(range.hasFrom()).toBeTruthy();
    expect(range.hasTo()).toBeTruthy();
    expect(range.getKind()).toBe(ValueKind.Date);
    expect(range.getFrom()).toEqual(new Date('2020-01-01'));
    expect(range.getTo()).toEqual(new Date('2020-02-01')); // to value should be next day of 2020-01-31
  });

  it('should run when parse wrong date', () => {
    const range = new FilterRange('2020-01-01', 'invalid-date');

    range.parse(ValueKind.Date);

    expect(range.getFrom()).toEqual(new Date('2020-01-01'));
    expect(range.getTo()).toBeNull(); // to value should be null when parse failed
  });

  it('should run when modify', () => {
    const range = new FilterRange();

    range.modify('20', '60');

    expect(range.hasValue()).toBeTruthy();
    expect(range.hasFrom()).toBeTruthy();
    expect(range.hasTo()).toBeTruthy();
    expect(range.getKind()).toBe(ValueKind.String);
    expect(range.getFrom()).toBe('20');
    expect(range.getTo()).toBe('60');
  });

  it('should not parse when has value', () => {
    const range = new FilterRange('10', '50');
    range.modify(15, 55);
    range.parse(ValueKind.String);

    expect(range.getFrom()).toBe(15);
    expect(range.getTo()).toBe(55);
  });
});
