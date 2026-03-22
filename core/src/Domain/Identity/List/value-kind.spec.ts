import {
  isValueKind,
  ValueKind,
  ValueParser,
} from '@/Domain/Identity/List/value-kind';

describe('ValueKind', () => {
  it('should run when check if is value kind', () => {
    expect(isValueKind(ValueKind.String)).toBeTruthy();
    expect(isValueKind(ValueKind.Boolean)).toBeTruthy();
    expect(isValueKind(ValueKind.Integer)).toBeTruthy();
    expect(isValueKind(ValueKind.Float)).toBeTruthy();
    expect(isValueKind(ValueKind.Date)).toBeTruthy();
    expect(isValueKind('vk:unknown')).toBeFalsy();
  });

  it('should parse boolean values correctly', () => {
    expect(ValueParser.parse(ValueKind.Boolean, 'true')).toBeTruthy();
    expect(ValueParser.parse(ValueKind.Boolean, '1')).toBeTruthy();
    expect(ValueParser.parse(ValueKind.Boolean, 'on')).toBeTruthy();
    expect(ValueParser.parse(ValueKind.Boolean, 'yes')).toBeTruthy();

    expect(ValueParser.parse(ValueKind.Boolean, 'false')).toBeFalsy();
    expect(ValueParser.parse(ValueKind.Boolean, '0')).toBeFalsy();
    expect(ValueParser.parse(ValueKind.Boolean, '2')).toBeFalsy();
    expect(ValueParser.parse(ValueKind.Boolean, 'off')).toBeFalsy();
    expect(ValueParser.parse(ValueKind.Boolean, 'no')).toBeFalsy();
    expect(ValueParser.parse(ValueKind.Boolean, 'wrong')).toBeFalsy();
  });

  it('should parse int values correctly', () => {
    expect(ValueParser.parse(ValueKind.Integer, '42')).toBe(42);
    expect(ValueParser.parse(ValueKind.Integer, '-10')).toBe(-10);
    expect(ValueParser.parse(ValueKind.Integer, '0')).toBe(0);
    expect(ValueParser.parse(ValueKind.Integer, 'abc')).toBe(0);
  });

  it('should parse float values correctly', () => {
    expect(ValueParser.parse(ValueKind.Float, '3.14')).toBeCloseTo(3.14);
    expect(ValueParser.parse(ValueKind.Float, '-2.5')).toBeCloseTo(-2.5);
    expect(ValueParser.parse(ValueKind.Float, '0')).toBeCloseTo(0);
    expect(ValueParser.parse(ValueKind.Float, 'abc')).toBeCloseTo(0);
  });

  it('should parse date values correctly', () => {
    expect(ValueParser.parse(ValueKind.Date, '2024-01-01')).toEqual(
      new Date('2024-01-01'),
    );

    expect(ValueParser.parse(ValueKind.Date, 'invalid-date')).toBeNull();
    expect(ValueParser.parse(ValueKind.Date, '')).toBeNull();
  });

  it('should parse list values correctly', () => {
    expect(ValueParser.toList('a,b,c')).toEqual(['a', 'b', 'c']);
    expect(ValueParser.toList('a; b; c')).toEqual(['a', 'b', 'c']);
    expect(ValueParser.toList('a b c')).toEqual(['a', 'b', 'c']);
  });

  it('should run when check if is short date', () => {
    expect(ValueParser.isShortDate('2024-01-01')).toBeTruthy();

    expect(ValueParser.isShortDate('2024-1-1')).toBeFalsy();
    expect(ValueParser.isShortDate('01-01-2024')).toBeFalsy();
    expect(ValueParser.isShortDate('2024/01/01')).toBeFalsy();
  });

  it('should run when parse string', () => {
    expect(ValueParser.parse(ValueKind.String, 'hello')).toBe('hello');
  });
});
