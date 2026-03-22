export enum FilterType {
  Wildcard = 'ft:wildcard',
  Match = 'ft:match',
  Fuzzy = 'ft:fuzzy',
  Range = 'ft:range',
  In = 'ft:in',
  All = 'ft:all',
  Exists = 'ft:exists',
}

export const isFilterType = (value: string): value is FilterType => {
  return Object.values(FilterType).includes(value as FilterType);
};

export const isValueList = (value: FilterType): boolean => {
  return [FilterType.In, FilterType.All].includes(value);
};
