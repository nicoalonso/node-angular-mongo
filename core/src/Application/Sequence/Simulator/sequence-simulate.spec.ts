import { SequenceNumberRepositoryStub } from '../../../../test/Doubles/Infrastructure/Persistence/sequence-number.repository-stub';
import { SequenceSimulate } from '@/Application/Sequence/Simulator/sequence-simulate';
import { InvalidSequenceTypeError } from '@/Domain/Sequence/Exception/invalid-sequence-type.error';

describe('SequenceSimulate', () => {
  let repoSequenceNumber: SequenceNumberRepositoryStub;
  let simulator: SequenceSimulate;

  beforeEach(() => {
    repoSequenceNumber = new SequenceNumberRepositoryStub();
    simulator = new SequenceSimulate(repoSequenceNumber);
  });

  it('should fail when sequence not found', async () => {
    const promise = simulator.dispatch('invalid-type');

    await expect(promise).rejects.toThrow(InvalidSequenceTypeError);
  });

  it('should run when simulate', async () => {
    const number = await simulator.dispatch('borrow');

    expect(number).toBeDefined();
    expect(number.format()).toBe('P-00002');
  });
});
