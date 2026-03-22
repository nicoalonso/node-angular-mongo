import { Inject } from '@nestjs/common';
import { CustomerRepository } from '@/Domain/Customer/customer.repository';
import { UserRepository } from '@/Domain/User/user-repository';
import { Customer } from '@/Domain/Customer/customer';
import { CustomerNotFoundError } from '@/Domain/Customer/Exception/customer-not-found.error';
import { ContactInfo } from '@/Domain/Customer/contact-info';
import { Address } from '@/Domain/Common/address';
import { CustomerUpdatePayload } from '@/Application/Customer/Updater/customer-update.payload';

export class CustomerUpdate {
  constructor(
    @Inject(CustomerRepository) private repoCustomer: CustomerRepository,
    @Inject(UserRepository) private repoUser: UserRepository,
  ) {}

  async dispatch(
    customerId: string,
    payload: CustomerUpdatePayload,
  ): Promise<Customer> {
    const customer = await this.repoCustomer.obtainById(customerId);
    if (null === customer) {
      throw new CustomerNotFoundError();
    }

    const contact = ContactInfo.create(
      payload.getContact().getEmail(),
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

    customer.modify(
      payload.getName(),
      payload.getSurname(),
      contact,
      address,
      payload.getVatNumber(),
      payload.isActive(),
      user.name,
    );
    await this.repoCustomer.save(customer);

    return customer;
  }
}
