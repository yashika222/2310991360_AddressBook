
# Address Book using TypeScript

## Project Description

Address Book is a console-based application developed using TypeScript.

The project is created as part of the TypeScript Object-Oriented Programming workshop.

It allows users to manage contact information such as name, phone number, email, and address.

## Features

- Add new contacts
- Display all contacts
- Search contacts by name
- Update contact details
- Delete contacts
- Handle errors using exception handling
- Log application activities
- Practice TypeScript OOP concepts
- Practice Git and GitHub

## Technologies Used

- TypeScript
- Node.js
- Git
- GitHub

## Project Structure

```text
address-book-typescript/
│
├── src/
│   ├── models/
│   │   └── Contact.ts
│   │
│   ├── decorators/
│   │   └── loggerDecorator.ts
│   │
│   ├── services/
│   │   └── AddressBook.ts
│   │
│   ├── utils/
│   │   └── logger.ts
│   │
│   └── index.ts
│
├── tsconfig.json
├── package.json
└── README.md
```

## TypeScript Concepts Used

### 1. Types

Used string, number, and array types.

### 2. Classes

Created Contact and AddressBook classes.

### 3. Interfaces

Used interfaces to define contact data structure.

### 4. Access Modifiers

Used public and private access modifiers.

### 5. Decorators

Used a method decorator for logging.

### 6. Exception Handling

Used try...catch and Error handling.

### 7. Logging

Created a Logger utility class.

### 8. File I/O

File handling can be implemented to store contacts in JSON files.

### 9. Source Control Management

Used Git and GitHub for version control.

## How to Run

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Compile TypeScript

```bash
npm run build
```

### Step 3: Run the Project

```bash
npm start
```

## Expected Output

```text
--- ALL CONTACTS ---

ID: 1
Name: Rahul
Phone: 9876543210
Email: rahul@example.com
Address: Chandigarh

--- SEARCH CONTACT ---

ID: 2
Name: Priya
Phone: 9876543211
Email: priya@example.com
Address: Delhi

--- UPDATE CONTACT ---

Contact updated successfully


--- DELETE CONTACT ---

Contact deleted successfully

Address Book Completed!
```

## Author

Yashika