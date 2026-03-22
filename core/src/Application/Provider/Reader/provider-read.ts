import { Inject } from '@nestjs/common';
import { ProviderRepository } from '@/Domain/Provider/provider.repository';
import { ProviderNotFoundError } from '@/Domain/Provider/Exception/provider-not-found.error';
import { Provider } from '@/Domain/Provider/provider';

export class ProviderRead {
  constructor(
    @Inject(ProviderRepository) private repoProvider: ProviderRepository,
  ) {}

  async dispatch(providerId: string): Promise<Provider> {
    const provider = await this.repoProvider.obtainById(providerId);
    if (null === provider) {
      throw new ProviderNotFoundError();
    }

    return provider;
  }
}
