import { BookDto, CreateBookDto, UpdateBookDto } from '@app/contracts'
import { Injectable } from '@nestjs/common'

@Injectable()
export class BooksService {
  private books: BookDto[] = [
    { id: 1, title: '1984', author: 'George Orwell', rating: 4.5 },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      rating: 4.8,
    },
    {
      id: 3,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      rating: 4.2,
    },
  ]

  create(createBookDto: CreateBookDto) {
    const newBook: BookDto = {
      id: this.books.length + 1,
      ...createBookDto,
    }
    this.books.push(newBook)
    return newBook
  }

  findAll() {
    return this.books
  }

  findOne(id: number) {
    return `This action returns a #${id} book`
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    return `This action updates a #${id} book`
  }

  remove(id: number) {
    return `This action removes a #${id} book`
  }
}
