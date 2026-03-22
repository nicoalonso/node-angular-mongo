import { FieldMap } from '@/Domain/Identity/List/field-map';
import { FilterType } from '@/Domain/Identity/List/filter-type';
import { ValueKind } from '@/Domain/Identity/List/value-kind';
import { FieldOption } from '@/Domain/Identity/List/field-option';

describe('FielMap', () => {
  it('should fail when create', () => {
    const map = new FieldMap('id', 'id');

    expect(map.getAlias()).toBe('id');
    expect(map.getFieldName()).toBe('id');
    expect(map.getType()).toBe(FilterType.Wildcard);
    expect(map.getKind()).toBe(ValueKind.String);
    expect(map.getOptions().canSelect()).toBeTruthy();
    expect(map.canSelect()).toBeTruthy();
    expect(map.canFilter()).toBeTruthy();
    expect(map.canSort()).toBeTruthy();
    expect(map.canExclude()).toBeFalsy();
    expect(map.canJoin()).toBeFalsy();
  });

  it('should run when defined as alias', () => {
    const map = new FieldMap('_id', 'id');

    expect(map.getAlias()).toBe('_id');
    expect(map.getFieldName()).toBe('id');
  });

  it('should run when alias and type', () => {
    const map = new FieldMap('id', FilterType.Match);

    expect(map.getAlias()).toBe('id');
    expect(map.getFieldName()).toBe('id');
    expect(map.getType()).toBe(FilterType.Match);
  });

  it('should run when alias and kind', () => {
    const map = new FieldMap('id', ValueKind.Float);

    expect(map.getAlias()).toBe('id');
    expect(map.getFieldName()).toBe('id');
    expect(map.getKind()).toBe(ValueKind.Float);
  });

  it('should run when alias, type and options', () => {
    const map = new FieldMap('id', [
      FilterType.Match,
      FieldOption.NoSelect,
      FieldOption.NoFilter,
    ]);

    expect(map.getAlias()).toBe('id');
    expect(map.getFieldName()).toBe('id');
    expect(map.getType()).toBe(FilterType.Match);
    expect(map.canSelect()).toBeFalsy();
    expect(map.canFilter()).toBeFalsy();
  });

  it('should run when exclude option', () => {
    const map = new FieldMap('id', [FieldOption.Exclude]);

    expect(map.getAlias()).toBe('id');
    expect(map.getFieldName()).toBe('id');
    expect(map.canExclude()).toBeTruthy();
  });

  it('should run when type, options and alias', () => {
    const map = new FieldMap('_id', [
      'id',
      FieldOption.NoSelect,
      FieldOption.NoFilter,
      FilterType.Match,
    ]);

    expect(map.getAlias()).toBe('_id');
    expect(map.getFieldName()).toBe('id');
    expect(map.getType()).toBe(FilterType.Match);
    expect(map.canSelect()).toBeFalsy();
    expect(map.canFilter()).toBeFalsy();
  });

  it('should run when range date', () => {
    const map = new FieldMap('createdAt', [
      'createdAt',
      FilterType.Range,
      ValueKind.Date,
    ]);

    expect(map.getAlias()).toBe('createdAt');
    expect(map.getFieldName()).toBe('createdAt');
    expect(map.getType()).toBe(FilterType.Range);
    expect(map.getKind()).toBe(ValueKind.Date);
  });
});
