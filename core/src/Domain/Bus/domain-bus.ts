import { DomainEvent } from '@/Domain/Bus/domain.event';

export interface DomainBus {
  dispatch(event: DomainEvent): void;
}

// istanbul ignore file
export const DomainBus = Symbol('DomainBus');
