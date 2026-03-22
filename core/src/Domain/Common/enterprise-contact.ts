export class EnterpriseContact {
  private email: string;
  private website: string;
  private phone1: string;
  private phone2: string;

  static create(
    email: string,
    website: string,
    phone1: string,
    phone2: string,
  ): EnterpriseContact {
    const contact = new EnterpriseContact();

    contact.email = email;
    contact.website = website;
    contact.phone1 = phone1;
    contact.phone2 = phone2;

    return contact;
  }

  getEmail(): string {
    return this.email;
  }

  getWebsite(): string {
    return this.website;
  }

  getPhone1(): string {
    return this.phone1;
  }

  getPhone2(): string {
    return this.phone2;
  }
}
