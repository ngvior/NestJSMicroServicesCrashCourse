import { Controller } from '@nestjs/common'
import { MessagePattern } from '@nestjs/microservices'
import { UserDto } from './dtos/user.dto'
import { UsersService } from './users.service'

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @MessagePattern('users.findAll')
  getUsers(): UserDto[] {
    return this.usersService.findAll()
  }
}
