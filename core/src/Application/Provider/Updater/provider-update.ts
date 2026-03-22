import { ProviderUpdatePayload } from '@/Application/Provider/Updater/provider-update.payload';
import { Provider } from '@/Domain/Provider/provider';
import { Inject } from '@nestjs/common';
import { ProviderRepository } from '@/Domain/Provider/provider.repository';
import { UserRepository } from '@/Domain/User/user-repository';
import { ProviderNotFoundError } from '@/Domain/Provider/Exception/provider-not-found.error';
import { EnterpriseContact } from '@/Domain/Common/enterprise-contact';
import { Address } from '@/Domain/Common/address';

export class ProviderUpdate {
  constructor(
    @Inject(ProviderRepository) private repoProvider: ProviderRepository,
    @Inject(UserRepository) private repoUser: UserRepository,
  ) {}

  async dispatch(
    providerId: string,
    payload: ProviderUpdatePayload,
  ): Promise<Provider> {
    const provider = await this.repoProvider.obtainById(providerId);
    if (null === provider) {
      throw new ProviderNotFoundError();
    }

    const address = Address.create(
      payload.getAddress().getStreet(),
      payload.getAddress().getPostalCode(),
      payload.getAddress().getCity(),
      payload.getAddress().getProvince(),
      payload.getAddress().getCountry(),
    );
    const user = this.repoUser.obtainUser();

    const contact = EnterpriseContact.create(
      payload.getContact().getEmail(),
      payload.getContact().getWebsite(),
      payload.getContact().getPhone1(),
      payload.getContact().getPhone2(),
    );

    provider.modify(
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
}
