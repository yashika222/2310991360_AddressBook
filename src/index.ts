
import { Contact } from "./models/Contact";
import { AddressBook } from "./services/AddressBook";
import { Logger } from "./utils/logger";

const addressBook = new AddressBook();

try {
  const contact1 = new Contact(
    1,
    "Rahul",
    "9876543210",
    "rahul@example.com",
    "Chandigarh"
  );

  const contact2 = new Contact(
    2,
    "Priya",
    "9876543211",
    "priya@example.com",
    "Delhi"
  );

  const contact3 = new Contact(
    3,
    "Amit",
    "9876543212",
    "amit@example.com",
    "Mumbai"
  );

  addressBook.addContact(contact1);
  addressBook.addContact(contact2);
  addressBook.addContact(contact3);

  console.log("\n--- ALL CONTACTS ---");

  addressBook.displayContacts();

  console.log("\n--- SEARCH CONTACT ---");

  const searchedContact = addressBook.searchContact("Priya");

  if (searchedContact) {
    searchedContact.displayContact();
  } else {
    Logger.warn("Contact not found");
  }

  console.log("\n--- UPDATE CONTACT ---");

  addressBook.updateContact(
    1,
    "Rahul Sharma",
    "9999999999",
    "rahul.sharma@example.com",
    "Panchkula"
  );

  console.log("\n--- AFTER UPDATE ---");

  addressBook.displayContacts();

  console.log("\n--- DELETE CONTACT ---");

  addressBook.deleteContact(3);

  console.log("\n--- AFTER DELETE ---");

  addressBook.displayContacts();

  console.log("\nAddress Book Completed!");
} catch (error) {
  if (error instanceof Error) {
    Logger.error(error.message);
  } else {
    Logger.error("Something went wrong");
  }
}