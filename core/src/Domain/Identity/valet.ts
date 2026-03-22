export class Valet {
  toBool(value: any, defaultValue: boolean | null = false): boolean | null {
    if (this.isNullOrUndefined(value)) {
      return defaultValue;
    }
    if (this.isObject(value)) {
      return !this.isEmpty(value);
    }
    if (this.isString(value)) {
      return !(value === '0' || (value as string).toLowerCase() === 'false');
    }
    return !!value;
  }

  toInt(value: any, defaultValue: number | null = 0): number | null {
    if (this.isNullOrUndefined(value)) {
      return defaultValue;
    }

    const valueNumber = this.toFloat(value, defaultValue);
    if (null == valueNumber) {
      return defaultValue;
    }
    return Math.trunc(valueNumber);
  }

  toFloat(value: any, defaultValue: number | null = 0.0): number | null {
    if (this.isNullOrUndefined(value)) {
      return defaultValue;
    }

    if (this.isBoolean(value)) {
      return value ? 1 : 0;
    }

    if (this.isDate(value)) {
      if (this.isValidDate(value as Date)) {
        return (value as Date).getTime();
      } else {
        return defaultValue;
      }
    }

    const valueString = this.toString(value);
    if (!valueString) {
      return defaultValue;
    }

    const valueNumber = parseFloat(valueString);
    if (isNaN(valueNumber)) {
      return defaultValue;
    }
    return valueNumber;
  }

  toString(value: any, defaultValue: string | null = ''): string | null {
    if (this.isNullOrUndefined(value)) {
      return defaultValue;
    }
    if (this.isDate(value)) {
      if (!this.isValidDate(value as Date)) {
        return defaultValue;
      }
      return (value as Date).toLocaleString();
    }
    if (this.isObject(value)) {
      return JSON.stringify(value);
    }
    if (this.isFunction(value)) {
      return '';
    }

    return String(value);
  }

  toArray(value: any, defaultValue: any[] | null = []): any[] | null {
    if (this.isNullOrUndefined(value)) {
      return defaultValue;
    }

    if (this.isArray(value)) {
      return value;
    }

    if (this.isLiteralObject(value)) {
      return Object.values(value as object);
    }

    return [value];
  }

  toDate(value: any, nullable: boolean = true): Date | null {
    const defaultValue = nullable ? null : new Date();

    if (this.isNullOrUndefined(value)) {
      return defaultValue;
    }

    if (this.isDate(value)) {
      return value;
    }

    if (this.isNumber(value)) {
      return new Date(value as number);
    }

    const valueString = this.toString(value);
    if (!valueString) {
      return defaultValue;
    }

    const timestamp = Date.parse(valueString);
    if (isNaN(timestamp)) {
      return defaultValue;
    }

    return new Date(timestamp);
  }

  toObject<T = object>(value: any, defaultValue: object | null = {}): T | null {
    if (!this.isLiteralObject(value)) {
      return defaultValue as T;
    }

    return value;
  }

  isEmpty(value: any): boolean {
    if (this.isArray(value)) {
      return !((value as any[]).length > 0);
    }
    if (null !== value && this.isObject(value)) {
      if (this.isDate(value)) {
        return !this.isValidDate(value as Date);
      }
      return !(Object.keys(value as object).length > 0);
    }

    return !value;
  }

  isBoolean(value: any): boolean {
    return typeof value === 'boolean';
  }

  isString(value: any): boolean {
    return typeof value === 'string';
  }

  isNumber(value: any): boolean {
    return typeof value === 'number';
  }

  isValidDate(date: Date): boolean {
    return !isNaN(date.getTime());
  }

  isDate(value: any): boolean {
    return (
      null !== value &&
      this.isObject(value) &&
      (value as object).constructor.name === 'Date'
    );
  }

  isArray(value: any): boolean {
    return Array.isArray(value);
  }

  isLiteralObject(value: any): boolean {
    return (
      null !== value &&
      this.isObject(value) &&
      (value as object).constructor.name === 'Object'
    );
  }

  isObject(value: any): boolean {
    return null !== value && typeof value === 'object';
  }

  isFunction(value: any): boolean {
    return typeof value === 'function';
  }

  isNullOrUndefined(value: any): boolean {
    return this.isNull(value) || this.isUndefined(value);
  }

  isNull(value: any): boolean {
    return value === null;
  }

  isUndefined(value: any): boolean {
    return typeof value === 'undefined';
  }
}
