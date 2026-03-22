import { FilterType, isFilterType } from '@/Domain/Identity/List/filter-type';
import { isValueKind, ValueKind } from '@/Domain/Identity/List/value-kind';
import { FieldOptions } from '@/Domain/Identity/List/field-options';
import { FieldOption } from '@/Domain/Identity/List/field-option';

export type FieldMapInput =
  | string
  | number
  | FilterType
  | FieldOption
  | ValueKind;

export class FieldMap {
  private fieldName: string;
  private type: FilterType;
  private kind: ValueKind;
  private readonly options: FieldOptions;

  constructor(
    private readonly alias: string,
    map: FieldMapInput | FieldMapInput[],
  ) {
    this.fieldName = '';
    this.type = FilterType.Wildcard;
    this.kind = ValueKind.String;
    this.options = new FieldOptions();

    this.parseMap(map);

    if (!this.fieldName) {
      this.fieldName = this.alias;
    }
  }

  private parseMap(map: FieldMapInput | FieldMapInput[]): void {
    if (Array.isArray(map)) {
      for (const item of map) {
        this.parseItem(item);
      }
    } else {
      this.parseItem(map);
    }
  }

  private parseItem(map: FieldMapInput): void {
    if (typeof map === 'number') {
      this.options.add(map);
    } else if (isFilterType(map)) {
      this.type = map;
    } else if (isValueKind(map)) {
      this.kind = map;
    } else {
      this.fieldName = map;
    }
  }

  getAlias(): string {
    return this.alias;
  }

  getFieldName(): string {
    return this.fieldName;
  }

  getType(): FilterType {
    return this.type;
  }

  getKind(): ValueKind {
    return this.kind;
  }

  getOptions(): FieldOptions {
    return this.options;
  }

  canSelect(): boolean {
    return this.options.canSelect();
  }

  canFilter(): boolean {
    return this.options.canFilter();
  }

  canSort(): boolean {
    return this.options.canSort();
  }

  canExclude(): boolean {
    return this.options.canExclude();
  }

  canJoin(): boolean {
    return this.options.canJoin();
  }
}
