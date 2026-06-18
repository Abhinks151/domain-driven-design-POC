import { BookRepository } from "../book/repository";
import { Member } from "./member";
import { MemberRepository } from "./repository";

export class CreateMemberUsecase {
  constructor(private memberRepository: MemberRepository) {}

  execute(name: string) {
    const member = new Member(name);
    this.memberRepository.save(member);
  }
}

export class BorrowBookUseCase {
  constructor(
    private bookRepository: BookRepository,
    private memberRepository: MemberRepository,
  ) {}

  execute(title: string, name: string) {
    const member = this.memberRepository.find(name);
    const book = this.bookRepository.find(title);

    if (!book) {
      throw new Error("Book not found");
    }

    book.borrow();

    member?.borrow(book);
  }
}

export class ReturnBookUseCase {
  constructor(
    private bookRepository: BookRepository,
    private memberRepository: MemberRepository,
  ) {}

  execute(title: string, name: string) {
    const member = this.memberRepository.find(name);
    const book = this.bookRepository.find(title);

    if (!book) {
      throw new Error("Book not found");
    }

    book.return();

    member?.return(book);
  }
}

