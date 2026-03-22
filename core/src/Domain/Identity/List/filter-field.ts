import { Field } from '@/Domain/Identity/List/field';
import { FilterType, isValueList } from '@/Domain/Identity/List/filter-type';
import { ValueKind, ValueParser } from '@/Domain/Identity/List/value-kind';
import { FilterRangeInterval } from '@/Domain/Identity/List/filter-range-interval';
import { FilterRange } from '@/Domain/Identity/List/filter-range';
import { FieldMap } from '@/Domain/Identity/List/field-map';
import { Collection } from '@/Domain/Identity/collection';

export type FilterValueType =
  | string
  | boolean
  | number
  | Date
  | string[]
  | boolean[]
  | number[]
  | Date[]
  | FilterRange
  | null;

export class FilterField extends Field {
  constructor(
    name: string,
    private input: string,
    private type: FilterType = FilterType.Wildcard,
    private kind: ValueKind = ValueKind.String,
    private value: FilterValueType = null,
  ) {
    super(name);

    this.value = this.value ?? this.input;
  }

  changeValue(
    newValue: FilterValueType,
    newType: FilterType | null = null,
    newKind: ValueKind | null = null,
  ) {
    this.value = newValue;
    if (null !== newType) {
      this.type = newType;
    }
    if (null !== newKind) {
      this.kind = newKind;
    }
  }

  range(interval: FilterRangeInterval, value: string): void {
    if (interval === FilterRangeInterval.None) {
      return;
    }

    if (this.isRange()) {
      if (interval === FilterRangeInterval.From) {
        (this.value as FilterRange).modify(value, null);
      } else {
        (this.value as FilterRange).modify(null, value);
      }
      return;
    }

    if (interval === FilterRangeInterval.From) {
      this.value = new FilterRange(value, '');
    } else {
      this.value = new FilterRange('', value);
    }
  }

  override mapping(fieldMap: FieldMap): void {
    super.mapping(fieldMap);
    this.type = fieldMap.getType();
    this.kind = fieldMap.getKind();
    this.parseValue();
  }

  private parseValue(): void {
    if (isValueList(this.type)) {
      this.parseList();
      return;
    }

    if (FilterType.Range == this.type) {
      this.parseRange();
      return;
    }

    this.value = ValueParser.parse(this.kind, this.input);
  }

  private parseRange(): void {
    if (!this.isRange()) {
      this.value = new FilterRange(this.input, '');
    }

    (this.value as FilterRange).parse(this.kind);
  }

  private parseList(): void {
    const listValues = ValueParser.toList(this.input);

    switch (this.kind) {
      case ValueKind.Integer:
        this.value = listValues.map((val) => ValueParser.toInt(val));
        break;
      case ValueKind.Float:
        this.value = listValues.map((val) => ValueParser.toFloat(val));
        break;
      case ValueKind.Boolean:
        this.value = listValues.map((val) => ValueParser.toBool(val));
        break;
      case ValueKind.Date:
        this.value = listValues
          .map((val) => ValueParser.toDate(val))
          .filter((date) => date !== null);
        break;
      default:
        this.value = listValues;
    }
  }

  hasValue(): boolean {
    if (null === this.value) {
      return false;
    }

    if (this.isRange()) {
      return (this.value as FilterRange).hasValue();
    }

    return (
      typeof this.value === 'boolean' ||
      typeof this.value === 'number' ||
      (typeof this.value === 'string' && this.value.trim() !== '') ||
      (this.value instanceof Date && !isNaN(this.value.getTime())) ||
      (this.isList() && (this.value as any[]).length > 0)
    );
  }

  isRange(): boolean {
    return (
      null !== this.value &&
      typeof this.value === 'object' &&
      (this.value as object).constructor.name === 'FilterRange'
    );
  }

  isList(): boolean {
    return Array.isArray(this.value);
  }

  getValue(): FilterValueType {
    return this.value;
  }

  getInput(): string {
    return this.input;
  }

  getType(): FilterType {
    return this.type;
  }

  getKind(): ValueKind {
    return this.kind;
  }
}

export type FilterFieldCollection = Collection<FilterField>;
