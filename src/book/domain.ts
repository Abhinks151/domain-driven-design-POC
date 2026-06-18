export class Book {
  constructor(
    private _title: string,
    private _isBorrowed: boolean = false,
  ) {
    this.validateBook(_title);
  }

  get title() {
    return this._title;
  }

  get isBorrowed() {
    return this._isBorrowed;
  }

  validateBook(title: string) {
    title = title.trim();
    if (!title) {
      throw new Error("Title is required");
    }

    if (title.length < 3) {
      throw new Error("Title must be at least 3 characters");
    }

    if (title.length > 50) {
      throw new Error("Title must be less than 50 characters");
    }
  }

  borrow() {
    if (this.isBorrowed) {
      throw new Error(`${this.title} is already borrowed`);
    }

    this._isBorrowed = true;
  }

  changeTitle(title: string) {
    this.validateBook(title);

    if (this.isBorrowed) {
      throw new Error(`${this.title} is borrowed`);
    }

    this._title = title;
  }

  return() {
    if (!this.isBorrowed) {
      throw new Error(`${this.title} is not borrowed`);
    }

    this._isBorrowed = false;
  }
}
