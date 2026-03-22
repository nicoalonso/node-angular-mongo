import { ListRepository } from '@/Domain/Identity/list.repository';
import { Editorial } from '@/Domain/Editorial/editorial';

export interface EditorialRepository extends ListRepository<Editorial> {
  obtainByName(name: string): Promise<Editorial | null>;
}

// istanbul ignore next
export const EditorialRepository = Symbol('EditorialRepository');
