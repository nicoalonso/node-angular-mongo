import { ListRepository } from '@/Domain/Identity/list.repository';
import { Provider } from '@/Domain/Provider/provider';

export interface ProviderRepository extends ListRepository<Provider> {
  obtainByName(name: string): Promise<Provider | null>;
}

// istanbul ignore next
export const ProviderRepository = Symbol('ProviderRepository');
