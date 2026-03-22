import { Inject } from '@nestjs/common';
import { EditorialRepository } from '@/Domain/Editorial/editorial.repository';
import { EditorialNotFoundError } from '@/Domain/Editorial/Exception/editorial-not-found.error';
import { Editorial } from '@/Domain/Editorial/editorial';

export class EditorialRead {
  constructor(
    @Inject(EditorialRepository) private repoEditorial: EditorialRepository,
  ) {}

  async dispatch(editorialId: string): Promise<Editorial> {
    const editorial = await this.repoEditorial.obtainById(editorialId);
    if (null === editorial) {
      throw new EditorialNotFoundError();
    }

    return editorial;
  }
}
