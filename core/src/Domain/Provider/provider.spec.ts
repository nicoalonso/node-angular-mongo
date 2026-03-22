import { EnterpriseContact } from '@/Domain/Common/enterprise-contact';
import { Address } from '@/Domain/Common/address';
import { EnterpriseContactMother } from '../../../test/Fixtures/Mothers/enterprise-contact.mother';
import { AddressMother } from '../../../test/Fixtures/Mothers/address.mother';
import { Provider } from '@/Domain/Provider/provider';
import { NameEmptyError } from '@/Domain/Identity/Exception/name-empty.error';

describe('Provider', () => {
  let contact: EnterpriseContact;
  let address: Address;

  beforeEach(() => {
    contact = EnterpriseContactMother.amazon();
    address = AddressMother.anytown();
  });

  it('should fail when name empty', () => {
    expect(() => {
      Provider.create('', 'Amazon', contact, address, 'VAT123456', 'user-id-1');
    }).toThrow(NameEmptyError);
  });

  it('should create', () => {
    const provider = Provider.create(
      'amazon',
      'Amazon',
      contact,
      address,
      'VAT123456',
      'user-id-1',
    );

    expect(provider.getName()).toBe('amazon');
    expect(provider.getComercialName()).toBe('Amazon');
    expect(provider.getContact()).toEqual(contact);
    expect(provider.getAddress()).toEqual(address);
    expect(provider.getVatNumber()).toBe('VAT123456');
  });

  it('should run when modify', () => {
    const provider = Provider.create(
      'amazon',
      'Amazon',
      contact,
      address,
      'VAT123456',
      'user-id-1',
    );

    provider.modify(
      'El Corte Inglés',
      'El Corte Inglés, Inc.',
      contact,
      address,
      'VAT654321',
      'user-id-2',
    );

    expect(provider.getName()).toBe('El Corte Inglés');
    expect(provider.getComercialName()).toBe('El Corte Inglés, Inc.');
    expect(provider.getContact()).toEqual(contact);
    expect(provider.getAddress()).toEqual(address);
    expect(provider.getVatNumber()).toBe('VAT654321');
  });

  it('should run when get descriptor', () => {
    const provider = Provider.create(
      'amazon',
      'Amazon',
      contact,
      address,
      'VAT123456',
      'user-id-1',
    );

    const descriptor = provider.getDescriptor();

    expect(descriptor.getId()).toBe(provider.getId());
    expect(descriptor.getName()).toBe(provider.getName());
  });
});
