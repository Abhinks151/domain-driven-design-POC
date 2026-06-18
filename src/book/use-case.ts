import { Book } from "./domain";
import { BookRepository } from "./repository";

export class CreateBookUseCase {
  constructor(private bookRepository: BookRepository) {}
  execute(title: string) {
    const book = new Book(title);
    this.bookRepository.save(book);
  }
}

export class FindAllBookUseCase {
  constructor(private bookRepository: BookRepository) {}
  execute() {
    return this.bookRepository.findAll();
  }
}

export class FindBookUseCase {
  constructor(private bookRepository: BookRepository) {}
  execute(title: string) {
    return this.bookRepository.find(title);
  }
}

export class BorrowBookUseCase {
  constructor(private bookRepository: BookRepository) {}
  execute(title: string) {
    const book = this.bookRepository.find(title);

    if (!book) {
      throw new Error("Book not found");
    }

    book.borrow();

    this.bookRepository.save(book);
  }
}

export class ChangeBookTitleUseCase {
  constructor(private bookRepository: BookRepository) {}
  execute(title: string, newTitle: string) {
    const book = this.bookRepository.find(title);

    if (!book) {
      throw new Error("Book not found");
    }

    book.changeTitle(newTitle);
    
    this.bookRepository.save(book);
  }
}

export class ReturnBookUseCase {
  constructor(private bookRepository: BookRepository) {}
  execute(title: string) {
    const book = this.bookRepository.find(title);

    if (!book) {
      throw new Error("Book not found");
    }

    book.return();

    this.bookRepository.save(book);
  }
}
