import { formatDate, Result } from '@/Presentation/Identity/result';
import { EntityViewData } from '@/Presentation/Identity/entity-view.data';
import { Editorial } from '@/Domain/Editorial/editorial';

export interface EditorialViewData extends EntityViewData {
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
}

export class EditorialReadView extends Result<EditorialViewData> {
  constructor(editorial: Editorial) {
    super(EditorialReadView.serialize(editorial));
  }

  static serialize(this: void, editorial: Editorial): EditorialViewData {
    return {
      id: editorial.getId(),
      name: editorial.getName(),
      comercialName: editorial.getComercialName(),
      contact: {
        email: editorial.getContact().getEmail(),
        website: editorial.getContact().getWebsite(),
        phone1: editorial.getContact().getPhone1(),
        phone2: editorial.getContact().getPhone2(),
      },
      address: {
        street: editorial.getAddress().getStreet(),
        postalCode: editorial.getAddress().getPostalCode(),
        city: editorial.getAddress().getCity(),
        province: editorial.getAddress().getProvince(),
        country: editorial.getAddress().getCountry(),
      },
      createdBy: editorial.getCreatedBy(),
      createdAt: formatDate(editorial.getCreatedAt())!,
      updatedBy: editorial.getUpdatedBy(),
      updatedAt: formatDate(editorial.getUpdatedAt()),
    };
  }
}
