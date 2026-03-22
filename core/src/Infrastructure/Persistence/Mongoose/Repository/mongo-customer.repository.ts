import { MongoRepository } from '@/Infrastructure/Persistence/Mongoose/Repository/mongo.repository';
import { Customer } from '@/Domain/Customer/customer';
import { CustomerRepository } from '@/Domain/Customer/customer.repository';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

export class MongoCustomerRepository
  extends MongoRepository<Customer>
  implements CustomerRepository
{
  constructor(@InjectModel('Customer') customerModel: Model<Customer>) {
    super(customerModel);
  }

  obtainByName(name: string, surname: string): Promise<Customer | null> {
    return this.findOneBy({ name, surname });
  }

  obtainByNumber(number: string): Promise<Customer | null> {
    return this.findOneBy({ 'membership.number': number });
  }

  protected make(): Customer {
    return new Customer();
  }
}
