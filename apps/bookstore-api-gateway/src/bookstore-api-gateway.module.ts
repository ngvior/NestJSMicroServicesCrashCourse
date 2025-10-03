import { Module } from '@nestjs/common'
import { BookstoreApiGatewayController } from './bookstore-api-gateway.controller'
import { BookstoreApiGatewayService } from './bookstore-api-gateway.service'
import { UsersModule } from './users/users.module'
import { ConfigModule } from '@nestjs/config'
import { BooksModule } from './books/books.module'

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), UsersModule, BooksModule],
  controllers: [BookstoreApiGatewayController],
  providers: [BookstoreApiGatewayService],
})
export class BookstoreApiGatewayModule {}
