import { Customer } from '@/Domain/Customer/customer';
import { Address } from '@/Domain/Common/address';
import { Membership } from '@/Domain/Customer/membership';
import { ContactInfo } from '@/Domain/Customer/contact-info';
import { NameEmptyError } from '@/Domain/Identity/Exception/name-empty.error';
import { MembershipMother } from '../../../test/Fixtures/Mothers/membership.mother';
import { ContactInfoMother } from '../../../test/Fixtures/Mothers/contact-info.mother';
import { AddressMother } from '../../../test/Fixtures/Mothers/address.mother';

describe('Customer', () => {
  let membership: Membership;
  let contact: ContactInfo;
  let address: Address;

  beforeEach(() => {
    membership = MembershipMother.active();
    contact = ContactInfoMother.doe();
    address = AddressMother.anytown();
  });

  it('should fail when empty name', () => {
    expect(() => {
      Customer.create('', 'Smith', membership, contact, address, '', 'test');
    }).toThrow(NameEmptyError);
  });

  it('should run when create', () => {
    const customer = Customer.create(
      'John',
      'Smith',
      membership,
      contact,
      address,
      '',
      'test',
    );

    expect(customer).toBeInstanceOf(Customer);
    expect(customer.getName()).toBe('John');
    expect(customer.getSurname()).toBe('Smith');
    expect(customer.getMembership()).toEqual(membership);
    expect(customer.getContact()).toEqual(contact);
    expect(customer.getAddress()).toEqual(address);
  });

  it('should run when modify', () => {
    const customer = Customer.create(
      'John',
      'Smith',
      membership,
      contact,
      address,
      '',
      'test',
    );

    customer.modify(
      'Jane',
      'Smith',
      contact,
      address,
      '454564545',
      true,
      'test',
    );

    expect(customer.getName()).toBe('Jane');
    expect(customer.getSurname()).toBe('Smith');
    expect(customer.getMembership().isActive()).toBeTruthy();
  });

  it('should run when deactivate', () => {
    const customer = Customer.create(
      'John',
      'Smith',
      membership,
      contact,
      address,
      '',
      'test',
    );

    customer.modify(
      'Jane',
      'Smith',
      contact,
      address,
      '454564545',
      false,
      'test',
    );

    expect(customer.getName()).toBe('Jane');
    expect(customer.getSurname()).toBe('Smith');
    expect(customer.getMembership().isActive()).toBeFalsy();
  });

  it('should run when get descriptor', () => {
    const customer = Customer.create(
      'John',
      'Smith',
      membership,
      contact,
      address,
      '',
      'test',
    );

    const descriptor = customer.getDescriptor();

    expect(descriptor.getId()).toEqual(customer.getId());
    expect(descriptor.getName()).toEqual(customer.getName());
    expect(descriptor.getSurname()).toEqual(customer.getSurname());
    expect(descriptor.getVatNumber()).toEqual(customer.getVatNumber());
    expect(descriptor.getNumber()).toEqual(
      customer.getMembership().getNumber(),
    );
  });
});
