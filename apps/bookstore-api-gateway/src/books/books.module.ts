import { Module } from '@nestjs/common'
import { BooksService } from './books.service'
import { BooksController } from './books.controller'
import { ClientsModule, Transport } from '@nestjs/microservices'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { BooksRepository } from './books.repository'
import { BOOKS_CLIENT } from '../constants'

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: BOOKS_CLIENT,
        imports: [ConfigModule],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            port: configService.get<number>('BOOKS_CLIENT_PORT', 3002),
          },
        }),
        inject: [ConfigService],
      },
    ]),
  ],
  providers: [BooksService, BooksRepository],
  controllers: [BooksController],
})
export class BooksModule {}
