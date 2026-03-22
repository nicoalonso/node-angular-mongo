import { ListQueryPayload } from '@/Domain/Identity/List/list-query.payload';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { CustomerListController } from '@/Infrastructure/Controller/V1/Customer/customer-list.controller';
import { CustomerRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/customer.repository-stub';
import { CustomerList } from '@/Application/Customer/List/customer-list';

describe('CustomerListController', () => {
  let repoCustomer: CustomerRepositoryStub;
  let controller: CustomerListController;

  beforeEach(() => {
    repoCustomer = new CustomerRepositoryStub();
    const lister = new CustomerList(repoCustomer);
    controller = new CustomerListController(lister);
  });

  it('should fail when bad request', async () => {
    const params = { test: 'value' } as ListQueryPayload;

    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when internal server error', async () => {
    repoCustomer.error('Database error');

    const params = {} as ListQueryPayload;
    const promise = controller.getList(params);

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when list', async () => {
    repoCustomer.attachAll();

    const params = {} as ListQueryPayload;

    const result = await controller.getList(params);

    expect(result.getItems().length).toBeGreaterThan(0);
  });
});
