import { ListRepository } from '@/Domain/Identity/list.repository';
import { Customer } from '@/Domain/Customer/customer';

export interface CustomerRepository extends ListRepository<Customer> {
  obtainByName(name: string, surname: string): Promise<Customer | null>;
  obtainByNumber(number: string): Promise<Customer | null>;
}

// istanbul ignore next
export const CustomerRepository = Symbol('CustomerRepository');
