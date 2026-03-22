import {
  FilterType,
  isFilterType,
  isValueList,
} from '@/Domain/Identity/List/filter-type';

describe('FilterType', () => {
  it('should run when is filter type', () => {
    expect(isFilterType(FilterType.Wildcard)).toBeTruthy();
    expect(isFilterType(FilterType.Match)).toBeTruthy();
    expect(isFilterType(FilterType.Fuzzy)).toBeTruthy();
    expect(isFilterType(FilterType.Range)).toBeTruthy();
    expect(isFilterType(FilterType.In)).toBeTruthy();
    expect(isFilterType(FilterType.All)).toBeTruthy();
    expect(isFilterType(FilterType.Exists)).toBeTruthy();

    expect(isFilterType('wrong filter')).toBeFalsy();
  });

  it('should run when is value list', () => {
    expect(isValueList(FilterType.In)).toBeTruthy();
    expect(isValueList(FilterType.All)).toBeTruthy();

    expect(isValueList(FilterType.Wildcard)).toBeFalsy();
    expect(isValueList(FilterType.Match)).toBeFalsy();
    expect(isValueList(FilterType.Fuzzy)).toBeFalsy();
    expect(isValueList(FilterType.Range)).toBeFalsy();
    expect(isValueList(FilterType.Exists)).toBeFalsy();
  });
});
