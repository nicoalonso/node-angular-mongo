import { FieldMap } from '@/Domain/Identity/List/field-map';

export class Field {
  protected alias: string;
  protected name: string;

  constructor(name: string) {
    this.name = name;
    this.alias = name;
  }

  static fromMap(fieldMap: FieldMap): Field {
    const field = new Field(fieldMap.getAlias());
    field.mapping(fieldMap);
    return field;
  }

  mapping(fieldMap: FieldMap): void {
    this.name = fieldMap.getFieldName();
  }

  lookup(name: string): void {
    this.name = name;
  }

  getAlias(): string {
    return this.alias;
  }

  getName(): string {
    return this.name;
  }

  is(name: string): boolean {
    return this.name === name;
  }
}
