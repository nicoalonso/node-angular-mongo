import { Inject } from '@nestjs/common';
import { Customer } from '@/Domain/Customer/customer';
import { CustomerRepository } from '@/Domain/Customer/customer.repository';
import { SequenceNumberRepository } from '@/Domain/Sequence/sequence-number.repository';
import { UserRepository } from '@/Domain/User/user-repository';
import { Membership } from '@/Domain/Customer/membership';
import { ContactInfo } from '@/Domain/Customer/contact-info';
import { Address } from '@/Domain/Common/address';
import { SequenceType } from '@/Domain/Sequence/sequence-type';
import { CustomerAlreadyExistsError } from '@/Domain/Customer/Exception/customer-already-exists.error';
import { CustomerCreatePayload } from '@/Application/Customer/Creator/customer-create.payload';

export class CustomerCreate {
  constructor(
    @Inject(CustomerRepository) private repoCustomer: CustomerRepository,
    @Inject(SequenceNumberRepository)
    private repoSequenceNumber: SequenceNumberRepository,
    @Inject(UserRepository) private repoUser: UserRepository,
  ) {}

  async dispatch(payload: CustomerCreatePayload): Promise<Customer> {
    await this.checkAlreadyExists(payload);

    const number = await this.generateMembershipNextNumber();
    const membership = Membership.create(number);

    const contact = ContactInfo.create(
      payload.getContact().getEmail(),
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
    const user = this.repoUser.obtainUser();

    const customer = Customer.create(
      payload.getName(),
      payload.getSurname(),
      membership,
      contact,
      address,
      payload.getVatNumber(),
      user.name,
    );
    await this.repoCustomer.save(customer);

    return customer;
  }

  private async checkAlreadyExists(
    payload: CustomerCreatePayload,
  ): Promise<void> {
    const customer = await this.repoCustomer.obtainByName(
      payload.getName(),
      payload.getSurname(),
    );
    if (null !== customer) {
      throw new CustomerAlreadyExistsError();
    }
  }

  private async generateMembershipNextNumber(): Promise<string> {
    let customer: Customer | null;
    let number: string;
    do {
      const sequence = await this.repoSequenceNumber.nextNumber(
        SequenceType.Membership,
      );
      number = sequence.format();

      customer = await this.repoCustomer.obtainByNumber(number);
    } while (null !== customer);

    return number;
  }
}
