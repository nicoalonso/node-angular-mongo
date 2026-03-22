import { EnterpriseContact } from '@/Domain/Common/enterprise-contact';
import { Address } from '@/Domain/Common/address';
import { EnterpriseContactMother } from '../../../test/Fixtures/Mothers/enterprise-contact.mother';
import { AddressMother } from '../../../test/Fixtures/Mothers/address.mother';
import { Editorial } from '@/Domain/Editorial/editorial';
import { NameEmptyError } from '@/Domain/Identity/Exception/name-empty.error';

describe('Editorial', () => {
  let contact: EnterpriseContact;
  let address: Address;

  beforeEach(() => {
    contact = EnterpriseContactMother.anaya();
    address = AddressMother.anytown();
  });

  it('should fail when name empty', () => {
    expect(() => {
      Editorial.create('', 'comercial name', contact, address, 'user-id-1');
    }).toThrow(NameEmptyError);
  });

  it('should run when create', () => {
    const editorial = Editorial.create(
      'Anaya',
      'comercial name',
      contact,
      address,
      'user-id-1',
    );

    expect(editorial.getName()).toBe('Anaya');
    expect(editorial.getComercialName()).toBe('comercial name');
    expect(editorial.getContact()).toEqual(contact);
    expect(editorial.getAddress()).toEqual(address);
  });

  it('should run when modify', () => {
    const editorial = Editorial.create(
      'Anaya',
      'comercial name',
      contact,
      address,
      'user-id-1',
    );

    editorial.modify(
      'Anaya Updated',
      'comercial name updated',
      contact,
      address,
      'user-id-2',
    );

    expect(editorial.getName()).toBe('Anaya Updated');
    expect(editorial.getComercialName()).toBe('comercial name updated');
  });

  it('should run when get descriptor', () => {
    const editorial = Editorial.create(
      'Anaya',
      'comercial name',
      contact,
      address,
      'user-id-1',
    );

    const descriptor = editorial.getDescriptor();

    expect(descriptor.getId()).toBe(editorial.getId());
    expect(descriptor.getName()).toBe(editorial.getName());
  });
});
