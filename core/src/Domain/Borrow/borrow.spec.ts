import { Customer } from '@/Domain/Customer/customer';
import { CustomerMother } from '../../../test/Fixtures/Mothers/customer.mother';
import { Borrow } from '@/Domain/Borrow/borrow';
import { InvalidBorrowNumberError } from '@/Domain/Borrow/Exception/invalid-borrow-number.error';

describe('Borrow', () => {
  let customer: Customer;

  beforeEach(() => {
    customer = CustomerMother.johnDoe();
  });

  it('should fail when invalid number', () => {
    expect(() => {
      Borrow.create(customer, '', 1, 'test');
    }).toThrow(InvalidBorrowNumberError);
  });

  it('should run when create', () => {
    const borrow = Borrow.create(customer, 'P-00001', 1, 'test');

    expect(borrow.getCustomer()).toEqual(customer.getDescriptor());
    expect(borrow.getNumber()).toBe('P-00001');
    expect(borrow.getTotalBooks()).toBe(1);
    expect(borrow.getBorrowDate()).toBeInstanceOf(Date);
    expect(borrow.getDueDate()).toBeInstanceOf(Date);
    expect(borrow.getTotalReturnedBooks()).toBe(0);
    expect(borrow.isReturned()).toBeFalsy();
    expect(borrow.getReturnedDate()).toBeNull();
    expect(borrow.hasPenalty()).toBeFalsy();
    expect(borrow.getPenaltyAmount()).toBe(0);
  });

  it('should run when modify pending', () => {
    const borrow = Borrow.create(customer, 'P-00001', 3, 'test');

    borrow.modify(2, 'test');

    expect(borrow.getTotalReturnedBooks()).toBe(2);
    expect(borrow.isReturned()).toBeFalsy();
    expect(borrow.getReturnedDate()).toBeNull();
  });

  it('should run when modify complete', () => {
    const borrow = Borrow.create(customer, 'P-00001', 3, 'test');

    borrow.modify(3, 'test');

    expect(borrow.getTotalReturnedBooks()).toBe(3);
    expect(borrow.isReturned()).toBeTruthy();
    expect(borrow.getReturnedDate()).not.toBeNull();
  });

  it('should run when penalize', () => {
    const borrow = Borrow.create(customer, 'P-00001', 3, 'test');

    borrow.penalize(10);

    expect(borrow.hasPenalty()).toBeTruthy();
    expect(borrow.getPenaltyAmount()).toBe(10);
  });
});
