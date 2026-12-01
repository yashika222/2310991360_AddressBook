
export interface ContactData {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
}

export class Contact {
  public id: number;
  public name: string;
  public phone: string;
  public email: string;
  private address: string;

  constructor(
    id: number,
    name: string,
    phone: string,
    email: string,
    address: string
  ) {
    this.id = id;
    this.name = name;
    this.phone = phone;
    this.email = email;
    this.address = address;
  }

  public getAddress(): string {
    return this.address;
  }

  public updateContact(
    name: string,
    phone: string,
    email: string,
    address: string
  ): void {
    this.name = name;
    this.phone = phone;
    this.email = email;
    this.address = address;
  }

  public displayContact(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Phone: ${this.phone}`);
    console.log(`Email: ${this.email}`);
    console.log(`Address: ${this.address}`);
  }
}