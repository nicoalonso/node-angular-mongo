import { Ref } from '../../../../test/Fixtures/ref';
import { BorrowRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow.repository-stub';
import { BorrowLineRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/borrow-line.repository-stub';
import { BorrowRead } from '@/Application/Borrow/Reader/borrow-read';
import { BorrowNotFoundError } from '@/Domain/Borrow/Exception/borrow-not-found.error';

describe('BorrowRead', () => {
  let repoBorrow: BorrowRepositoryStub;
  let repoBorrowLine: BorrowLineRepositoryStub;
  let reader: BorrowRead;

  beforeEach(() => {
    repoBorrow = new BorrowRepositoryStub();
    repoBorrowLine = new BorrowLineRepositoryStub(repoBorrow);
    reader = new BorrowRead(repoBorrow, repoBorrowLine);
  });

  it('should fail when not exist', async () => {
    const promise = reader.dispatch('unknown-id');

    await expect(promise).rejects.toThrow(BorrowNotFoundError);
  });

  it('should run', async () => {
    const borrow = repoBorrow.put(Ref.BorrowJohnDoe);
    repoBorrowLine.attach(Ref.BorrowLineJohnQuijote);

    const item = await reader.dispatch('borrow-id-1');

    expect(item).toEqual(borrow);
  });
});
