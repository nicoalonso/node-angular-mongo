export class ContactInfo {
  private email: string;
  private phone1: string;
  private phone2: string;

  static create(email: string, phone1: string, phone2: string): ContactInfo {
    const contact = new ContactInfo();

    contact.email = email;
    contact.phone1 = phone1;
    contact.phone2 = phone2;

    return contact;
  }

  getEmail(): string {
    return this.email;
  }

  getPhone1(): string {
    return this.phone1;
  }

  getPhone2(): string {
    return this.phone2;
  }
}
