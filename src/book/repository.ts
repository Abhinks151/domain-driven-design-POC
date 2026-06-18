import { Book } from "./domain";

export class BookRepository {
  constructor(private books: Book[]) {}

  save(book: Book) {
    const index = this.books.findIndex((b) => b.title === book.title);

    if (index === -1) {
      this.books.push(book);
    } else {
      this.books[index] = book;
    }
  }

  find(title: string) {
    return this.books.find((book) => book.title === title);
  }

  findAll() {
    return this.books;
  }

  delete(title: string) {
    this.books = this.books.filter((book) => book.title !== title);
  }
}

// find
// create
// save
// delete
