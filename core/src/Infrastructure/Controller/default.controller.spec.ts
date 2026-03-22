import { DefaultController } from './default.controller';

describe('DefaultController', () => {
  it('should run', () => {
    const controller = new DefaultController();

    const result = controller.getIndex();

    expect(result.data).toEqual([]);
  });
});
