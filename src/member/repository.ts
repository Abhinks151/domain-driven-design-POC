import { Member } from "./member";

export class MemberRepository {
  constructor(private member: Member[]) {}

  save(member: Member) {
    const index = this.member.findIndex((b) => b.name === member.name);

    if (index === -1) {
      this.member.push(member);
    } else {
      this.member[index] = member;
    }
  }

  find(name: string) {
    return this.member.find((book) => book.name === name);
  }

  findAll() {
    return this.member;
  }

  delete(name: string) {
    this.member = this.member.filter((member) => member.name !== name);
  }
}

// find
// create
// save
// delete
