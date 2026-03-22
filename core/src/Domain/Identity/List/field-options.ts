import { FieldOption } from '@/Domain/Identity/List/field-option';
import { match } from 'ts-pattern';

export class FieldOptions {
  constructor(
    private select: boolean = true,
    private filter: boolean = true,
    private sort: boolean = true,
    private exclude: boolean = false,
    private join: boolean = false,
  ) {}

  add(option: FieldOption): void {
    match(option)
      .with(FieldOption.NoSelect, () => (this.select = false))
      .with(FieldOption.NoFilter, () => (this.filter = false))
      .with(FieldOption.NoSort, () => (this.sort = false))
      .with(FieldOption.Exclude, () => (this.exclude = true))
      .with(FieldOption.Join, () => (this.join = true));
  }

  canSelect(): boolean {
    return this.select;
  }

  canFilter(): boolean {
    return this.filter;
  }

  canSort(): boolean {
    return this.sort;
  }

  canExclude(): boolean {
    return this.exclude;
  }

  canJoin(): boolean {
    return this.join;
  }
}
