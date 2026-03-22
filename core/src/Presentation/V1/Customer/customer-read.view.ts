import { formatDate, Result } from '@/Presentation/Identity/result';
import { EntityViewData } from '@/Presentation/Identity/entity-view.data';
import { Customer } from '@/Domain/Customer/customer';

export interface CustomerViewData extends EntityViewData {
  name: string;
  surname: string;
  membership: {
    number: string;
    active: boolean;
    endedAt: string | null;
  };
  contact: {
    email: string;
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

export class CustomerReadView extends Result<CustomerViewData> {
  constructor(customer: Customer) {
    super(CustomerReadView.serialize(customer));
  }

  static serialize(this: void, customer: Customer): CustomerViewData {
    return {
      id: customer.getId(),
      name: customer.getName(),
      surname: customer.getSurname(),
      membership: {
        number: customer.getMembership().getNumber(),
        active: customer.getMembership().isActive(),
        endedAt: formatDate(customer.getMembership().getEndedAt()),
      },
      contact: {
        email: customer.getContact().getEmail(),
        phone1: customer.getContact().getPhone1(),
        phone2: customer.getContact().getPhone2(),
      },
      address: {
        street: customer.getAddress().getStreet(),
        postalCode: customer.getAddress().getPostalCode(),
        city: customer.getAddress().getCity(),
        province: customer.getAddress().getProvince(),
        country: customer.getAddress().getCountry(),
      },
      vatNumber: customer.getVatNumber(),
      createdBy: customer.getCreatedBy(),
      createdAt: formatDate(customer.getCreatedAt())!,
      updatedBy: customer.getUpdatedBy(),
      updatedAt: formatDate(customer.getUpdatedAt()),
    };
  }
}
