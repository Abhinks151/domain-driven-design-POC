import { Book } from "../book/domain";

export class Member {
  constructor(
    private _name: string,
    private _borrowedBooks: Book[] = [],
  ) {
    this.validateBook(_name);
  }

  get name() {
    return this._name;
  }

  get borrowedBooks() {
    return this._borrowedBooks;
  }

  validateBook(name: string) {
    name = name.trim();
    if (!name) {
      throw new Error("Name is required");
    }

    if (name.length < 3) {
      throw new Error("Name must be at least 3 characters");
    }

    if (name.length > 50) {
      throw new Error("Name must be less than 50 characters");
    }
  }

  checkMaxLimit() {
    return this._borrowedBooks.length < 5;
  }

  borrow(book: Book) {
    if (!this.checkMaxLimit()) {
      throw new Error("You can't borrow more than 5 books");
    }

    this._borrowedBooks.push(book);
  }

  return(book: Book) {
    this._borrowedBooks = this._borrowedBooks.filter(
      (b) => b.title !== book.title,
    );
  }
}
