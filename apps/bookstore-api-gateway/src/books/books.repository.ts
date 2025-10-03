import { BookDto as ClientBookDto } from '@app/contracts'
import { BookDto } from './dto/book.dto'

export class BooksRepository {
  mapClientBookToBookDto(clientBook: ClientBookDto): BookDto {
    const { id, ...bookDto } = clientBook
    return bookDto
  }
}
