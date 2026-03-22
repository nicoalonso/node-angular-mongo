import { Pagination } from '@/Domain/Identity/List/pagination';

describe('Pagination', () => {
  it('should run when create', () => {
    const pagination = new Pagination();

    expect(pagination.getTotal()).toBe(0);
    expect(pagination.getPage()).toBe(1);
    expect(pagination.getRowsPerPage()).toBe(10);
    expect(pagination.getTotalPages()).toBe(0);
  });

  it('should run when is valid', () => {
    const pagination = new Pagination(100, 2, 10);

    expect(pagination.getTotal()).toBe(100);
    expect(pagination.getPage()).toBe(2);
    expect(pagination.getRowsPerPage()).toBe(10);
    expect(pagination.getTotalPages()).toBe(10);
  });
});
