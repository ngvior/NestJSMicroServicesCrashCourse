import { Injectable } from '@nestjs/common'
import { UserDto } from './dtos/user.dto'

@Injectable()
export class UsersService {
  private users: UserDto[] = [
    {
      id: 1,
      name: 'John Doe',
      age: 30,
    },
    {
      id: 2,
      name: 'Jane Smith',
      age: 25,
    },
  ]

  findAll(): UserDto[] {
    return this.users
  }
}
