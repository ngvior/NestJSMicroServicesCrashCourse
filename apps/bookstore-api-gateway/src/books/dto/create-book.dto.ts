import { PickType } from '@nestjs/mapped-types'
import { BookDto } from './book.dto'

export class CreateBookDto extends PickType(BookDto, ['title', 'author', 'rating'] as const) {}
