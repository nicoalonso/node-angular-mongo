import { Inject } from '@nestjs/common';
import { EditorialRepository } from '@/Domain/Editorial/editorial.repository';
import { UserRepository } from '@/Domain/User/user-repository';
import { Editorial } from '@/Domain/Editorial/editorial';
import { EditorialAlreadyExistsError } from '@/Domain/Editorial/Exception/editorial-already-exists.error';
import { EditorialCreatePayload } from '@/Application/Editorial/Creator/editorial-create.payload';
import { EnterpriseContact } from '@/Domain/Common/enterprise-contact';
import { Address } from '@/Domain/Common/address';

export class EditorialCreate {
  constructor(
    @Inject(EditorialRepository) private repoEditorial: EditorialRepository,
    @Inject(UserRepository) private repoUser: UserRepository,
  ) {}

  async dispatch(payload: EditorialCreatePayload): Promise<Editorial> {
    await this.checkAlreadyExists(payload);

    const user = this.repoUser.obtainUser();
    const contact = EnterpriseContact.create(
      payload.getContact().getEmail(),
      payload.getContact().getWebsite(),
      payload.getContact().getPhone1(),
      payload.getContact().getPhone2(),
    );
    const address = Address.create(
      payload.getAddress().getStreet(),
      payload.getAddress().getPostalCode(),
      payload.getAddress().getCity(),
      payload.getAddress().getProvince(),
      payload.getAddress().getCountry(),
    );

    const editorial = Editorial.create(
      payload.getName(),
      payload.getComercialName(),
      contact,
      address,
      user.name,
    );

    await this.repoEditorial.save(editorial);
    return editorial;
  }

  private async checkAlreadyExists(
    payload: EditorialCreatePayload,
  ): Promise<void> {
    const editorial = await this.repoEditorial.obtainByName(payload.getName());
    if (null !== editorial) {
      throw new EditorialAlreadyExistsError();
    }
  }
}
