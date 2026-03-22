import {
  FilterRangeInterval,
  intervalCheck,
  lcfirst,
} from '@/Domain/Identity/List/filter-range-interval';

describe('FilterRangeInterval', () => {
  it('should false when check field name', () => {
    const [name, interval] = intervalCheck('name');

    expect(name).toBe('name');
    expect(interval).toBe(FilterRangeInterval.None);
  });

  it('should from when check field name', () => {
    const [name, interval] = intervalCheck('fromDate');

    expect(name).toBe('date');
    expect(interval).toBe(FilterRangeInterval.From);
  });

  it('should to when check field name', () => {
    const [name, interval] = intervalCheck('toDate');

    expect(name).toBe('date');
    expect(interval).toBe(FilterRangeInterval.To);
  });

  it('should run when use lcfirst', () => {
    expect(lcfirst('Name')).toBe('name');
    expect(lcfirst('')).toBe('');
  });
});
