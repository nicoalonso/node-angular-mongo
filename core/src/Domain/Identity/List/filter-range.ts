import {
  ValueKind,
  ValueParser,
  ValueType,
} from '@/Domain/Identity/List/value-kind';

export class FilterRange {
  private from: ValueType;
  private to: ValueType;
  private kind: ValueKind;

  constructor(from: string = '', to: string = '') {
    this.from = from;
    this.to = to;
    this.kind = ValueKind.String;
  }

  parse(kind: ValueKind): void {
    if (typeof this.from !== 'string' && typeof this.to !== 'string') {
      return;
    }

    this.kind = kind;
    let fromValue: string = this.from as string;
    let toValue: string = this.to as string;

    if (kind === ValueKind.Date) {
      fromValue = fromValue.trim();
      toValue = toValue.trim();
    }

    this.from = ValueParser.parse(kind, fromValue);
    this.to = ValueParser.parse(kind, toValue);

    if (
      kind === ValueKind.Date &&
      null !== this.to &&
      ValueParser.isShortDate(toValue)
    ) {
      (this.to as Date).setDate((this.to as Date).getDate() + 1);
    }
  }

  modify(from: ValueType = null, to: ValueType = null): void {
    if (null !== from) {
      this.from = from;
    }

    if (null !== to) {
      this.to = to;
    }
  }

  hasValue(): boolean {
    return this.hasFrom() || this.hasTo();
  }

  hasFrom(): boolean {
    return this.from !== null && this.from !== '';
  }

  hasTo(): boolean {
    return this.to !== null && this.to !== '';
  }

  getKind(): ValueKind {
    return this.kind;
  }

  getFrom(): ValueType {
    return this.from;
  }

  getTo(): ValueType {
    return this.to;
  }
}
