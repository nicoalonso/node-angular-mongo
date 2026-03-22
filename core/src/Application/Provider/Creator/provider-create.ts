import { ProviderCreatePayload } from '@/Application/Provider/Creator/provider-create.payload';
import { Provider } from '@/Domain/Provider/provider';
import { Inject } from '@nestjs/common';
import { ProviderRepository } from '@/Domain/Provider/provider.repository';
import { UserRepository } from '@/Domain/User/user-repository';
import { ProviderAlreadyExistsError } from '@/Domain/Provider/Exception/provider-already-exists.error';
import { EnterpriseContact } from '@/Domain/Common/enterprise-contact';
import { Address } from '@/Domain/Common/address';

export class ProviderCreate {
  constructor(
    @Inject(ProviderRepository) private repoProvider: ProviderRepository,
    @Inject(UserRepository) private repoUser: UserRepository,
  ) {}

  async dispatch(payload: ProviderCreatePayload): Promise<Provider> {
    await this.checkAlreadyExists(payload);

    const contact = EnterpriseContact.create(
      payload.getContact().getEmail(),
      payload.getContact().getWebsite(),
      payload.getContact().getPhone1(),
      payload.getContact().getPhone2(),
    );
    const user = this.repoUser.obtainUser();

    const address = Address.create(
      payload.getAddress().getStreet(),
      payload.getAddress().getPostalCode(),
      payload.getAddress().getCity(),
      payload.getAddress().getProvince(),
      payload.getAddress().getCountry(),
    );

    const provider = Provider.create(
      payload.getName(),
      payload.getComercialName(),
      contact,
      address,
      payload.getVatNumber(),
      user.name,
    );
    await this.repoProvider.save(provider);

    return provider;
  }

  async checkAlreadyExists(payload: ProviderCreatePayload): Promise<void> {
    const provider = await this.repoProvider.obtainByName(payload.getName());
    if (null !== provider) {
      throw new ProviderAlreadyExistsError();
    }
  }
}
