
import { Contact } from "../models/Contact";
import { LogMethod } from "../decorators/loggerDecorator";
import { Logger } from "../utils/logger";

export class AddressBook {
  private contacts: Contact[] = [];

  @LogMethod
  public addContact(contact: Contact): void {
    this.contacts.push(contact);

    Logger.info(`Contact added: ${contact.name}`);
  }

  @LogMethod
  public displayContacts(): void {
    if (this.contacts.length === 0) {
      Logger.warn("Address book is empty");
      return;
    }

    this.contacts.forEach((contact) => {
      contact.displayContact();
      console.log("--------------------");
    });
  }

  @LogMethod
  public searchContact(name: string): Contact | undefined {
    return this.contacts.find(
      (contact) =>
        contact.name.toLowerCase() === name.toLowerCase()
    );
  }

  @LogMethod
  public updateContact(
    id: number,
    name: string,
    phone: string,
    email: string,
    address: string
  ): void {
    const contact = this.contacts.find(
      (contact) => contact.id === id
    );

    if (!contact) {
      throw new Error("Contact not found");
    }

    contact.updateContact(name, phone, email, address);

    Logger.info("Contact updated successfully");
  }

  @LogMethod
  public deleteContact(id: number): void {
    const contactIndex = this.contacts.findIndex(
      (contact) => contact.id === id
    );

    if (contactIndex === -1) {
      throw new Error("Contact not found");
    }

    this.contacts.splice(contactIndex, 1);

    Logger.info("Contact deleted successfully");
  }

  public getAllContacts(): Contact[] {
    return this.contacts;
  }
}