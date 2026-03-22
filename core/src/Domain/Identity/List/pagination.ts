export class Pagination {
  constructor(
    private total: number = 0,
    private page: number = 1,
    private rowsPerPage: number = 10,
  ) {}

  getTotal(): number {
    return this.total;
  }

  getPage(): number {
    return this.page;
  }

  getRowsPerPage(): number {
    return this.rowsPerPage;
  }

  getTotalPages(): number {
    if (this.total <= 0 || this.rowsPerPage <= 0) {
      return 0;
    }

    return Math.ceil(this.total / this.rowsPerPage);
  }
}
