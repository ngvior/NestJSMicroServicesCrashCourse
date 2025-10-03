import { NestFactory } from '@nestjs/core'
import { BooksAppModule } from './books-app.module'
import { MicroserviceOptions, Transport } from '@nestjs/microservices'

async function bootstrap() {
  const port = parseInt(process.env.BOOKS_CLIENT_PORT || '3002', 10)
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(BooksAppModule, {
    transport: Transport.TCP,
    options: {
      port: port,
    },
  })
  await app.listen()
  console.log(`📚 Books microservice running on port ${port}`)
}
bootstrap()
