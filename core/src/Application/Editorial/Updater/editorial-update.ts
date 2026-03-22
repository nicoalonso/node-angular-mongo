import { Inject } from '@nestjs/common';
import { EditorialRepository } from '@/Domain/Editorial/editorial.repository';
import { UserRepository } from '@/Domain/User/user-repository';
import { EditorialUpdatePayload } from '@/Application/Editorial/Updater/editorial-update.payload';
import { Editorial } from '@/Domain/Editorial/editorial';
import { EditorialNotFoundError } from '@/Domain/Editorial/Exception/editorial-not-found.error';
import { EnterpriseContact } from '@/Domain/Common/enterprise-contact';
import { Address } from '@/Domain/Common/address';

export class EditorialUpdate {
  constructor(
    @Inject(EditorialRepository) private repoEditorial: EditorialRepository,
    @Inject(UserRepository) private repoUser: UserRepository,
  ) {}

  async dispatch(
    editorialId: string,
    payload: EditorialUpdatePayload,
  ): Promise<Editorial> {
    const editorial = await this.repoEditorial.obtainById(editorialId);
    if (null === editorial) {
      throw new EditorialNotFoundError();
    }

    const address = Address.create(
      payload.getAddress().getStreet(),
      payload.getAddress().getPostalCode(),
      payload.getAddress().getCity(),
      payload.getAddress().getProvince(),
      payload.getAddress().getCountry(),
    );
    const contact = EnterpriseContact.create(
      payload.getContact().getEmail(),
      payload.getContact().getWebsite(),
      payload.getContact().getPhone1(),
      payload.getContact().getPhone2(),
    );

    const user = this.repoUser.obtainUser();
    editorial.modify(
      payload.getName(),
      payload.getComercialName(),
      contact,
      address,
      user.name,
    );
    await this.repoEditorial.save(editorial);

    return editorial;
  }
}
