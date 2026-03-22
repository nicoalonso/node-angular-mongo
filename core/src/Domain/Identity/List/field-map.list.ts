import { FieldMap, FieldMapInput } from '@/Domain/Identity/List/field-map';
import { Field } from '@/Domain/Identity/List/field';

export type FieldMapRecord = Record<string, FieldMapInput | FieldMapInput[]>;

export class FieldMapList {
  private fields: Map<string, FieldMap>;

  constructor(fieldMap: FieldMapRecord) {
    this.fields = new Map<string, FieldMap>();

    for (const alias in fieldMap) {
      const valueMap = fieldMap[alias];
      const item = new FieldMap(alias, valueMap);
      this.fields.set(alias, item);
    }
  }

  hasField(name: string): boolean {
    return this.fields.has(name);
  }

  canSelect(field: Field): boolean {
    const fieldMap = this.getFieldMap(field);
    return !!fieldMap && fieldMap.canSelect();
  }

  canFilter(field: Field): boolean {
    const fieldMap = this.getFieldMap(field);
    return !!fieldMap && fieldMap.canFilter();
  }

  canSort(field: Field): boolean {
    const fieldMap = this.getFieldMap(field);
    return !!fieldMap && fieldMap.canSort();
  }

  private getFieldMap(field: Field): FieldMap | null {
    if (!this.fields.has(field.getAlias())) {
      return null;
    }

    const fieldMap = this.fields.get(field.getAlias())!;
    field.mapping(fieldMap);
    return fieldMap;
  }
}
