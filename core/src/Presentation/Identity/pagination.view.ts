import { Pagination } from '@/Domain/Identity/List/pagination';

export class PaginationView {
  public readonly total: number;
  public readonly page: number;
  public readonly rowsPerPage: number;
  public readonly totalPages: number;

  constructor(pagination: Pagination) {
    this.total = pagination.getTotal();
    this.page = pagination.getPage();
    this.rowsPerPage = pagination.getRowsPerPage();
    this.totalPages = pagination.getTotalPages();
  }
}
