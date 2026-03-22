import { EntityRepositoryStub } from './entity.repository-stub';
import { SaleLine, SaleLineCollection } from '@/Domain/Sale/sale-line';
import { SaleLineRepository } from '@/Domain/Sale/sale-line.repository';
import { SaleRepositoryStub } from './sale.repository-stub';
import { BookRepositoryStub } from './book.repository-stub';
import { Ref } from '../../../Fixtures/ref';
import { SaleLineMother } from '../../../Fixtures/Mothers/sale-line.mother';

export class SaleLineRepositoryStub
  extends EntityRepositoryStub<SaleLine>
  implements SaleLineRepository
{
  constructor(
    private repoSale?: SaleRepositoryStub,
    private repoBook?: BookRepositoryStub,
  ) {
    super();
  }

  obtainBySale(saleId: string): Promise<SaleLineCollection> {
    this.queryFilter = saleId;
    return Promise.resolve(this.list);
  }

  obtainByBook(bookId: string, limit?: number): Promise<SaleLineCollection> {
    this.queryFilter = `${bookId}:${limit}`;
    return Promise.resolve(this.list);
  }

  protected makeFixtures(): void {
    const johnDoeSale1 = this.repoSale?.get(Ref.SaleJohnDoe1);
    const johnDoeSale2 = this.repoSale?.get(Ref.SaleJohnDoe2);

    const romeoAndJuliet = this.repoBook?.get(Ref.BookRomeoAndJuliet);
    const donQuijote = this.repoBook?.get(Ref.BookDonQuijote);

    const saleLineJohnDoe1Line1 = SaleLineMother.johnSale1Line1({
      sale: johnDoeSale1,
      book: romeoAndJuliet,
    });
    this.addFixture(Ref.SaleLineJohnDoe1Line1, saleLineJohnDoe1Line1);

    const saleLineJohnDoe1Line2 = SaleLineMother.johnSale1Line2({
      sale: johnDoeSale1,
      book: donQuijote,
    });
    this.addFixture(Ref.SaleLineJohnDoe1Line2, saleLineJohnDoe1Line2);

    const saleLineJohnDoe2Line1 = SaleLineMother.johnSale2Line1({
      sale: johnDoeSale2,
      book: romeoAndJuliet,
    });
    this.addFixture(Ref.SaleLineJohnDoe2Line1, saleLineJohnDoe2Line1);
  }
}
