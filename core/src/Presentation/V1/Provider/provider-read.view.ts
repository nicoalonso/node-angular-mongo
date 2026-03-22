import { formatDate, Result } from '@/Presentation/Identity/result';
import { EntityViewData } from '@/Presentation/Identity/entity-view.data';
import { Provider } from '@/Domain/Provider/provider';

export interface ProviderViewData extends EntityViewData {
  name: string;
  comercialName: string;
  contact: {
    email: string;
    website: string;
    phone1: string;
    phone2: string;
  };
  address: {
    street: string;
    postalCode: string;
    city: string;
    province: string;
    country: string;
  };
  vatNumber: string;
}

export class ProviderReadView extends Result<ProviderViewData> {
  constructor(provider: Provider) {
    super(ProviderReadView.serialize(provider));
  }

  static serialize(this: void, provider: Provider): ProviderViewData {
    return {
      id: provider.getId(),
      name: provider.getName(),
      comercialName: provider.getComercialName(),
      contact: {
        email: provider.getContact().getEmail(),
        website: provider.getContact().getWebsite(),
        phone1: provider.getContact().getPhone1(),
        phone2: provider.getContact().getPhone2(),
      },
      address: {
        street: provider.getAddress().getStreet(),
        postalCode: provider.getAddress().getPostalCode(),
        city: provider.getAddress().getCity(),
        province: provider.getAddress().getProvince(),
        country: provider.getAddress().getCountry(),
      },
      vatNumber: provider.getVatNumber(),
      createdBy: provider.getCreatedBy(),
      createdAt: formatDate(provider.getCreatedAt())!,
      updatedBy: provider.getUpdatedBy(),
      updatedAt: formatDate(provider.getUpdatedAt()),
    };
  }
}
