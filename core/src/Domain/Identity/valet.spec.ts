import { Valet } from '@/Domain/Identity/valet';

describe('Valet', () => {
  let valet: Valet;

  beforeEach(() => {
    valet = new Valet();
  });

  it('should run when isEmpty', () => {
    expect(valet.isEmpty('42')).toBeFalsy();
    expect(valet.isEmpty(42)).toBeFalsy();
    expect(valet.isEmpty(true)).toBeFalsy();
    expect(valet.isEmpty([1, 2])).toBeFalsy();
    expect(valet.isEmpty({ key: 'value' })).toBeFalsy();
    expect(valet.isEmpty(new Date())).toBeFalsy();

    expect(valet.isEmpty('')).toBeTruthy();
    expect(valet.isEmpty(0)).toBeTruthy();
    expect(valet.isEmpty(false)).toBeTruthy();
    expect(valet.isEmpty([])).toBeTruthy();
    expect(valet.isEmpty({})).toBeTruthy();
    expect(valet.isEmpty(null)).toBeTruthy();
    expect(valet.isEmpty(undefined)).toBeTruthy();
    expect(valet.isEmpty(new Date('wrong date'))).toBeTruthy();
  });

  it('should run when is boolean', () => {
    expect(valet.isBoolean(true)).toBeTruthy();
    expect(valet.isBoolean(false)).toBeTruthy();

    expect(valet.isBoolean('true')).toBeFalsy();
    expect(valet.isBoolean('false')).toBeFalsy();
    expect(valet.isBoolean(1)).toBeFalsy();
    expect(valet.isBoolean(0)).toBeFalsy();
    expect(valet.isBoolean(null)).toBeFalsy();
    expect(valet.isBoolean(undefined)).toBeFalsy();
  });

  it('should run when is string', () => {
    expect(valet.isString('42')).toBeTruthy();
    expect(valet.isString('')).toBeTruthy();

    expect(valet.isString(42)).toBeFalsy();
    expect(valet.isString(true)).toBeFalsy();
    expect(valet.isString([])).toBeFalsy();
    expect(valet.isString({})).toBeFalsy();
    expect(valet.isString(null)).toBeFalsy();
    expect(valet.isString(undefined)).toBeFalsy();
  });

  it('should run when is number', () => {
    expect(valet.isNumber(42)).toBeTruthy();
    expect(valet.isNumber(0)).toBeTruthy();

    expect(valet.isNumber('42')).toBeFalsy();
    expect(valet.isNumber(true)).toBeFalsy();
    expect(valet.isNumber([])).toBeFalsy();
    expect(valet.isNumber({})).toBeFalsy();
    expect(valet.isNumber(null)).toBeFalsy();
    expect(valet.isNumber(undefined)).toBeFalsy();
  });

  it('should run when is valid date', () => {
    expect(valet.isValidDate(new Date())).toBeTruthy();
    expect(valet.isValidDate(new Date('2024-01-01'))).toBeTruthy();

    expect(valet.isValidDate(new Date('wrong date'))).toBeFalsy();
  });

  it('should run when is date', () => {
    expect(valet.isDate(new Date())).toBeTruthy();
    expect(valet.isDate(new Date('2024-01-01'))).toBeTruthy();

    expect(valet.isDate('2024-01-01')).toBeFalsy();
    expect(valet.isDate(42)).toBeFalsy();
    expect(valet.isDate(true)).toBeFalsy();
    expect(valet.isDate([])).toBeFalsy();
    expect(valet.isDate({})).toBeFalsy();
    expect(valet.isDate(null)).toBeFalsy();
    expect(valet.isDate(undefined)).toBeFalsy();
  });

  it('should run when is array', () => {
    expect(valet.isArray([])).toBeTruthy();
    expect(valet.isArray([1, 2, 3])).toBeTruthy();

    expect(valet.isArray('not an array')).toBeFalsy();
    expect(valet.isArray(42)).toBeFalsy();
    expect(valet.isArray(true)).toBeFalsy();
    expect(valet.isArray({})).toBeFalsy();
    expect(valet.isArray(null)).toBeFalsy();
    expect(valet.isArray(undefined)).toBeFalsy();
  });

  it('should run when is literal object', () => {
    expect(valet.isLiteralObject({})).toBeTruthy();
    expect(valet.isLiteralObject({ key: 'value' })).toBeTruthy();

    expect(valet.isLiteralObject(new Date())).toBeFalsy();
    expect(valet.isLiteralObject([])).toBeFalsy();
    expect(valet.isLiteralObject('not an object')).toBeFalsy();
    expect(valet.isLiteralObject(42)).toBeFalsy();
    expect(valet.isLiteralObject(true)).toBeFalsy();
    expect(valet.isLiteralObject(null)).toBeFalsy();
    expect(valet.isLiteralObject(undefined)).toBeFalsy();
  });

  it('should run when is object', () => {
    expect(valet.isObject({})).toBeTruthy();
    expect(valet.isObject({ key: 'value' })).toBeTruthy();
    expect(valet.isObject(new Date())).toBeTruthy();
    expect(valet.isObject([])).toBeTruthy();

    expect(valet.isObject('not an object')).toBeFalsy();
    expect(valet.isObject(42)).toBeFalsy();
    expect(valet.isObject(true)).toBeFalsy();
    expect(valet.isObject(undefined)).toBeFalsy();
    expect(valet.isObject(null)).toBeFalsy();
  });

  it('should run when is function', () => {
    expect(valet.isFunction(() => {})).toBeTruthy();
    expect(valet.isFunction(function () {})).toBeTruthy();

    expect(valet.isFunction('not a function')).toBeFalsy();
    expect(valet.isFunction(42)).toBeFalsy();
    expect(valet.isFunction(true)).toBeFalsy();
    expect(valet.isFunction([])).toBeFalsy();
    expect(valet.isFunction({})).toBeFalsy();
    expect(valet.isFunction(null)).toBeFalsy();
    expect(valet.isFunction(undefined)).toBeFalsy();
  });

  it('should run when is null', () => {
    expect(valet.isNull(null)).toBeTruthy();

    expect(valet.isNull(undefined)).toBeFalsy();
    expect(valet.isNull(0)).toBeFalsy();
    expect(valet.isNull('')).toBeFalsy();
    expect(valet.isNull(false)).toBeFalsy();
    expect(valet.isNull([])).toBeFalsy();
    expect(valet.isNull({})).toBeFalsy();
    expect(valet.isNull(new Date())).toBeFalsy();
  });

  it('should run when is undefined', () => {
    expect(valet.isUndefined(undefined)).toBeTruthy();

    expect(valet.isUndefined(null)).toBeFalsy();
    expect(valet.isUndefined(0)).toBeFalsy();
    expect(valet.isUndefined('')).toBeFalsy();
    expect(valet.isUndefined(false)).toBeFalsy();
    expect(valet.isUndefined([])).toBeFalsy();
    expect(valet.isUndefined({})).toBeFalsy();
    expect(valet.isUndefined(new Date())).toBeFalsy();
  });

  it('should run when to bool', () => {
    expect(valet.toBool(true)).toBeTruthy();
    expect(valet.toBool('true')).toBeTruthy();
    expect(valet.toBool('1')).toBeTruthy();
    expect(valet.toBool([1, 2])).toBeTruthy();
    expect(valet.toBool({ key: 'value' })).toBeTruthy();
    expect(valet.toBool(new Date())).toBeTruthy();

    expect(valet.toBool(false)).toBeFalsy();
    expect(valet.toBool('false')).toBeFalsy();
    expect(valet.toBool('0')).toBeFalsy();
    expect(valet.toBool(null)).toBeFalsy();
    expect(valet.toBool(undefined)).toBeFalsy();
    expect(valet.toBool([])).toBeFalsy();
    expect(valet.toBool({})).toBeFalsy();
    expect(valet.toBool(new Date('wrong date'))).toBeFalsy();
  });

  it('should run when to bool as nullable', () => {
    expect(valet.toBool(null, null)).toBeNull();
    expect(valet.toBool(undefined, null)).toBeNull();

    expect(valet.toBool(true, null)).toBeTruthy();
    expect(valet.toBool(false, null)).toBeFalsy();
  });

  it('should run when to int', () => {
    expect(valet.toInt(42)).toBe(42);
    expect(valet.toInt('42')).toBe(42);
    expect(valet.toInt(true)).toBe(1);
    expect(valet.toInt(false)).toBe(0);

    const date = new Date('2024-01-01');
    expect(valet.toInt(date)).toBe(Math.trunc(date.getTime()));

    expect(valet.toInt('not a number')).toBe(0);
    expect(valet.toInt(null)).toBe(0);
    expect(valet.toInt(undefined)).toBe(0);
    expect(valet.toInt([])).toBe(0);
    expect(valet.toInt({})).toBe(0);
    expect(valet.toInt(new Date('wrong date'))).toBe(0);
  });

  it('should run when to int as nullable', () => {
    expect(valet.toInt(null, null)).toBeNull();
    expect(valet.toInt(undefined, null)).toBeNull();
    expect(valet.toInt('', null)).toBeNull();
    expect(valet.toInt('not a number', null)).toBeNull();
    expect(valet.toInt(new Date('wrong date'), null)).toBeNull();

    expect(valet.toInt(42, null)).toBe(42);
    expect(valet.toInt('42', null)).toBe(42);
  });

  it('should run when to float', () => {
    expect(valet.toFloat(42)).toBe(42);
    expect(valet.toFloat(3.14)).toBe(3.14);
    expect(valet.toFloat('42')).toBe(42);
    expect(valet.toFloat('3.14')).toBe(3.14);
    expect(valet.toFloat(true)).toBe(1);
    expect(valet.toFloat(false)).toBe(0);

    const date = new Date('2024-01-01');
    expect(valet.toFloat(date)).toBe(date.getTime());

    expect(valet.toFloat('not a number')).toBe(0);
    expect(valet.toFloat(null)).toBe(0);
    expect(valet.toFloat(undefined)).toBe(0);
    expect(valet.toFloat([])).toBe(0);
    expect(valet.toFloat({})).toBe(0);
    expect(valet.toFloat(new Date('wrong date'))).toBe(0);
  });

  it('should run when to float as nullable', () => {
    expect(valet.toFloat(null, null)).toBeNull();
    expect(valet.toFloat(undefined, null)).toBeNull();
    expect(valet.toFloat('', null)).toBeNull();
    expect(valet.toFloat('not a number', null)).toBeNull();
    expect(valet.toFloat(new Date('wrong date'), null)).toBeNull();

    expect(valet.toFloat(42, null)).toBe(42);
    expect(valet.toFloat(3.14, null)).toBe(3.14);
    expect(valet.toFloat('42', null)).toBe(42);
    expect(valet.toFloat('3.14', null)).toBe(3.14);
  });

  it('should run when to string', () => {
    expect(valet.toString('hello')).toBe('hello');
    expect(valet.toString(42)).toBe('42');
    expect(valet.toString(true)).toBe('true');
    expect(valet.toString(false)).toBe('false');
    expect(valet.toString([1, 2])).toBe('[1,2]');
    expect(valet.toString({ key: 'value' })).toBe('{"key":"value"}');

    const date = new Date('2024-01-01');
    expect(valet.toString(date)).toBe(date.toLocaleString());

    expect(valet.toString(null)).toBe('');
    expect(valet.toString(undefined)).toBe('');
    expect(valet.toString(new Date('wrong date'))).toBe('');
    expect(valet.toString(() => true)).toBe('');
  });

  it('should run when to string is nullable', () => {
    expect(valet.toString(null, null)).toBeNull();
    expect(valet.toString(undefined, null)).toBeNull();
    expect(valet.toString(new Date('wrong date'), null)).toBeNull();

    expect(valet.toString('hello', null)).toBe('hello');
    expect(valet.toString(42, null)).toBe('42');
  });

  it('should run when to array', () => {
    expect(valet.toArray([1, 2])).toEqual([1, 2]);
    expect(valet.toArray('not an array')).toEqual(['not an array']);
    expect(valet.toArray(42)).toEqual([42]);
    expect(valet.toArray(true)).toEqual([true]);
    expect(valet.toArray(false)).toEqual([false]);
    expect(valet.toArray({ key: 'value' })).toEqual(['value']);
    expect(valet.toArray(new Date('2024-01-01'))).toEqual([
      new Date('2024-01-01'),
    ]);
    expect(valet.toArray(null)).toEqual([]);
    expect(valet.toArray(undefined)).toEqual([]);
  });

  it('should run when to array is nullable', () => {
    expect(valet.toArray(null, null)).toBeNull();
    expect(valet.toArray(undefined, null)).toBeNull();

    expect(valet.toArray([1, 2], null)).toEqual([1, 2]);
    expect(valet.toArray('not an array', null)).toEqual(['not an array']);
  });

  it('should run when to date', () => {
    const date = new Date('2024-01-01');
    expect(valet.toDate(date)).toEqual(date);
    expect(valet.toDate('2024-01-01')).toEqual(date);
    expect(valet.toDate(42)).toBeInstanceOf(Date);

    expect(valet.toDate('')).toBeNull();
    expect(valet.toDate('not a date')).toBeNull();
    expect(valet.toDate(true)).toBeNull();
    expect(valet.toDate(false)).toBeNull();
    expect(valet.toDate([])).toBeNull();
    expect(valet.toDate({})).toBeNull();
    expect(valet.toDate(null)).toBeNull();
    expect(valet.toDate(undefined)).toBeNull();
  });

  it('should run when to date is not nullable', () => {
    const date = new Date('2024-01-01');
    expect(valet.toDate(date, false)).toEqual(date);
    expect(valet.toDate('2024-01-01', false)).toEqual(date);
    expect(valet.toDate(42, false)).toBeInstanceOf(Date);

    expect(valet.toDate('', false)).toBeInstanceOf(Date);
    expect(valet.toDate('not a date', false)).toBeInstanceOf(Date);
    expect(valet.toDate(true, false)).toBeInstanceOf(Date);
    expect(valet.toDate(false, false)).toBeInstanceOf(Date);
    expect(valet.toDate([], false)).toBeInstanceOf(Date);
    expect(valet.toDate({}, false)).toBeInstanceOf(Date);
    expect(valet.toDate(null, false)).toBeInstanceOf(Date);
    expect(valet.toDate(undefined, false)).toBeInstanceOf(Date);
  });

  it('should run when to object', () => {
    expect(valet.toObject({ key: 'value' })).toEqual({ key: 'value' });

    expect(valet.toObject('not an object')).toEqual({});
    expect(valet.toObject(42)).toEqual({});
    expect(valet.toObject(true)).toEqual({});
    expect(valet.toObject(false)).toEqual({});
    expect(valet.toObject([])).toEqual({});
    expect(valet.toObject(new Date())).toEqual({});
    expect(valet.toObject(null)).toEqual({});
    expect(valet.toObject(undefined)).toEqual({});
  });

  it('should run when to object is nullable', () => {
    expect(valet.toObject(null, null)).toBeNull();
    expect(valet.toObject(undefined, null)).toBeNull();
    expect(valet.toObject('not an object', null)).toBeNull();
    expect(valet.toObject(42, null)).toBeNull();
    expect(valet.toObject(true, null)).toBeNull();
    expect(valet.toObject(false, null)).toBeNull();
    expect(valet.toObject([], null)).toBeNull();
    expect(valet.toObject(new Date(), null)).toBeNull();

    expect(valet.toObject({ key: 'value' }, null)).toEqual({ key: 'value' });
  });
});
