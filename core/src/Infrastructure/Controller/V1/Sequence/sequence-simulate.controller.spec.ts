import { SequenceNumberRepositoryStub } from '../../../../../test/Doubles/Infrastructure/Persistence/sequence-number.repository-stub';
import { SequenceSimulate } from '@/Application/Sequence/Simulator/sequence-simulate';
import { SequenceSimulateController } from '@/Infrastructure/Controller/V1/Sequence/sequence-simulate.controller';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';

describe('SequenceSimulateController', () => {
  let repoSequenceNumber: SequenceNumberRepositoryStub;
  let controller: SequenceSimulateController;

  beforeEach(() => {
    repoSequenceNumber = new SequenceNumberRepositoryStub();
    const simulator = new SequenceSimulate(repoSequenceNumber);
    controller = new SequenceSimulateController(simulator);
  });

  it('should fail when wrong type', async () => {
    const promise = controller.simulate('invalid-type');

    await expect(promise).rejects.toThrow(BadRequestException);
  });

  it('should fail when wrong type', async () => {
    repoSequenceNumber.error('simulate error');

    const promise = controller.simulate('borrow');

    await expect(promise).rejects.toThrow(InternalServerErrorException);
  });

  it('should run when simulate', async () => {
    const result = await controller.simulate('borrow');

    expect(result).toBeDefined();
    expect((result.data as { number: string }).number).toBe('P-00002');
  });
});
