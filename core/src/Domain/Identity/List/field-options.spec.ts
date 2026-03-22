import { FieldOptions } from '@/Domain/Identity/List/field-options';
import { FieldOption } from '@/Domain/Identity/List/field-option';

describe('FieldOptions', () => {
  it('should run when create', () => {
    const options = new FieldOptions();

    expect(options.canSelect()).toBeTruthy();
    expect(options.canFilter()).toBeTruthy();
    expect(options.canSort()).toBeTruthy();
    expect(options.canExclude()).toBeFalsy();
    expect(options.canJoin()).toBeFalsy();
  });

  it('should run when merge options', () => {
    const options = new FieldOptions();
    options.add(FieldOption.NoSelect);
    options.add(FieldOption.NoSort);

    expect(options.canSelect()).toBeFalsy();
    expect(options.canFilter()).toBeTruthy();
    expect(options.canSort()).toBeFalsy();
    expect(options.canExclude()).toBeFalsy();
    expect(options.canJoin()).toBeFalsy();
  });

  it('should run when no filter', () => {
    const options = new FieldOptions();
    options.add(FieldOption.NoFilter);

    expect(options.canSelect()).toBeTruthy();
    expect(options.canFilter()).toBeFalsy();
    expect(options.canSort()).toBeTruthy();
    expect(options.canExclude()).toBeFalsy();
    expect(options.canJoin()).toBeFalsy();
  });

  it('should run when exclude', () => {
    const options = new FieldOptions();
    options.add(FieldOption.Exclude);

    expect(options.canSelect()).toBeTruthy();
    expect(options.canFilter()).toBeTruthy();
    expect(options.canSort()).toBeTruthy();
    expect(options.canExclude()).toBeTruthy();
    expect(options.canJoin()).toBeFalsy();
  });

  it('should run when join', () => {
    const options = new FieldOptions();
    options.add(FieldOption.Join);

    expect(options.canSelect()).toBeTruthy();
    expect(options.canFilter()).toBeTruthy();
    expect(options.canSort()).toBeTruthy();
    expect(options.canExclude()).toBeFalsy();
    expect(options.canJoin()).toBeTruthy();
  });
});
