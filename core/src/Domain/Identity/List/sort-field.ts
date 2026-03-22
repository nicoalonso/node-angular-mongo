import { Field } from '@/Domain/Identity/List/field';
import { Collection } from '@/Domain/Identity/collection';

const ASC_PREFIX: string = '+';
const DESC_PREFIX: string = '-';

export enum SortDirection {
  Ascending = 'asc',
  Descending = 'desc',
}

export class SortField extends Field {
  constructor(
    name: string,
    private readonly direction: SortDirection = SortDirection.Ascending,
  ) {
    super(name);
  }

  static fromString(sortValue: string): SortField {
    let name = sortValue;
    let direction = SortDirection.Ascending;

    if (sortValue.startsWith(ASC_PREFIX)) {
      name = sortValue.substring(ASC_PREFIX.length);
    } else if (sortValue.startsWith(DESC_PREFIX)) {
      name = sortValue.substring(DESC_PREFIX.length);
      direction = SortDirection.Descending;
    }

    return new SortField(name, direction);
  }

  isAscending(): boolean {
    return this.direction === SortDirection.Ascending;
  }

  getDirection(): SortDirection {
    return this.direction;
  }
}

export type SortFieldCollection = Collection<SortField>;
