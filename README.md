# Library Management System (PoC)

A simple **Library Management System** built with **TypeScript** to demonstrate **Domain-Driven Design (DDD)** and **Clean Architecture** concepts.

## Features

* Create books and members
* Borrow and return books
* In-memory storage (no database)
* Business rules enforced inside domain entities
* Clean separation between domain, repository, and use case layers

---

## Project Structure

```text
src/
├── book/
│   ├── domain.ts
│   ├── repository.ts
│   └── usecase.ts
└── member/
    ├── member.ts
    ├── repository.ts
    └── usecase.ts
```

---

## Business Rules

### Books

* Title must be **3–50 characters**
* A borrowed book cannot be renamed
* A book cannot be borrowed twice
* A book cannot be returned unless it is borrowed

### Members

* Name must be **3–50 characters**
* A member can borrow **up to 5 books**

---

## Example Usage

```ts
import { BookRepository } from "./book/repository";
import { MemberRepository } from "./member/repository";
import { CreateBookUseCase } from "./book/usecase";
import { CreateMemberUsecase, BorrowBookUseCase } from "./member/usecase";

const bookRepo = new BookRepository([]);
const memberRepo = new MemberRepository([]);

const createBook = new CreateBookUseCase(bookRepo);
const createMember = new CreateMemberUsecase(memberRepo);
const borrowBook = new BorrowBookUseCase(bookRepo, memberRepo);

createBook.execute("The Hobbit");
createMember.execute("John Doe");

borrowBook.execute("The Hobbit", "John Doe");

console.log("Book borrowed successfully!");
```

---

## Architecture

* **Domain** – Contains business entities and validation rules
* **Repository** – Handles data storage (in-memory)
* **Use Cases** – Implements application-specific operations like borrowing and returning books

---

## Future Improvements

* [ ] Add repository interfaces
* [ ] Integrate a database (PostgreSQL + Prisma/TypeORM)
* [ ] Add unit and integration tests
* [ ] Expose functionality through an Express or NestJS API
