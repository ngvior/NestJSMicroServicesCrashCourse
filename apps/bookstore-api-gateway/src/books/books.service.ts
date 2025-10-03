import {
  BOOKS_PATTERNS,
  BookDto as ClientBookDto,
  CreateBookDto as ClientCreateBookDto,
  UpdateBookDto as ClientUpdateBookDto,
} from '@app/contracts'
import { Inject, Injectable } from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'
import { map, Observable } from 'rxjs'
import { BooksRepository } from './books.repository'
import { BookDto } from './dto/book.dto'
import { UpdateBookDto } from './dto/update-book.dto'
import { BOOKS_CLIENT } from '../constants'

@Injectable()
export class BooksService {
  constructor(
    @Inject(BOOKS_CLIENT) private readonly booksClient: ClientProxy,
    private readonly booksRepository: BooksRepository,
  ) {}

  create(createBookDto: ClientCreateBookDto): Observable<BookDto> {
    return this.booksClient
      .send<ClientBookDto, ClientCreateBookDto>(BOOKS_PATTERNS.CREATE, createBookDto)
      .pipe(map(this.booksRepository.mapClientBookToBookDto))
  }

  findAll() {
    return this.booksClient.send<ClientBookDto[]>(BOOKS_PATTERNS.FIND_ALL, {})
  }

  findOne(id: string) {
    return this.booksClient.send<ClientBookDto>(BOOKS_PATTERNS.FIND_ONE, {
      id,
    })
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    return this.booksClient.send<ClientBookDto, ClientUpdateBookDto>(BOOKS_PATTERNS.UPDATE, { id, ...updateBookDto })
  }

  remove(id: string) {
    return this.booksClient.send<ClientBookDto>(BOOKS_PATTERNS.REMOVE, { id })
  }
}
