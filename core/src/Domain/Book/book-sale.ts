export class BookSale {
  private saleable: boolean;
  private price: number;
  private discount: number;

  static create(saleable: boolean, price: number, discount: number): BookSale {
    const sale = new BookSale();
    sale.saleable = saleable;
    sale.price = price;
    sale.discount = discount;

    return sale;
  }

  isSaleable(): boolean {
    return this.saleable;
  }

  getPrice(): number {
    return this.price;
  }

  getDiscount(): number {
    return this.discount;
  }
}
