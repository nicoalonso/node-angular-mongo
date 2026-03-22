export enum FilterRangeInterval {
  None = '',
  From = 'from',
  To = 'to',
}

export const intervalCheck = (name: string): [string, FilterRangeInterval] => {
  let interval = FilterRangeInterval.None;
  if (name.startsWith(FilterRangeInterval.From)) {
    interval = FilterRangeInterval.From;
  } else if (name.startsWith(FilterRangeInterval.To)) {
    interval = FilterRangeInterval.To;
  } else {
    return [name, interval];
  }

  name = lcfirst(name.substring(interval.length));
  return [name, interval];
};

export const lcfirst = (name: string): string => {
  if (name.length === 0) {
    return name;
  }
  return name.charAt(0).toLowerCase() + name.slice(1);
};
