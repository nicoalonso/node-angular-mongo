import { match } from 'ts-pattern';

const LIST_SEPARATOR_PATTERN = /[,; ]/;

export enum ValueKind {
  String = 'vk:string',
  Boolean = 'vk:boolean',
  Integer = 'vk:integer',
  Float = 'vk:float',
  Date = 'vk:date',
}

export type ValueType = string | boolean | number | Date | null;

export const isValueKind = (value: string): value is ValueKind => {
  return Object.values(ValueKind).includes(value as ValueKind);
};

export class ValueParser {
  static parse(kind: ValueKind, value: string): ValueType {
    return match(kind)
      .with(ValueKind.Boolean, () => ValueParser.toBool(value))
      .with(ValueKind.Integer, () => ValueParser.toInt(value))
      .with(ValueKind.Float, () => ValueParser.toFloat(value))
      .with(ValueKind.Date, () => ValueParser.toDate(value))
      .otherwise(() => value);
  }

  static toBool(input: string): boolean {
    return match(input.toLowerCase())
      .with('true', () => true)
      .with('1', () => true)
      .with('on', () => true)
      .with('yes', () => true)
      .otherwise(() => false);
  }

  static toInt(input: string): number {
    const parsed = parseInt(input, 10);
    return isNaN(parsed) ? 0 : parsed;
  }

  static toFloat(input: string): number {
    const parsed = parseFloat(input);
    return isNaN(parsed) ? 0 : parsed;
  }

  static toDate(input: string): Date | null {
    if (!input) {
      return null;
    }

    const date = new Date(input);
    return isNaN(date.getTime()) ? null : date;
  }

  static isShortDate(input: string): boolean {
    return /^\d{4}-\d{2}-\d{2}$/.test(input);
  }

  static toList(input: string): string[] {
    return input
      .split(LIST_SEPARATOR_PATTERN)
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  }
}
