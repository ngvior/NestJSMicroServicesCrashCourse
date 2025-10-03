import { NestFactory } from '@nestjs/core'
import { MicroserviceOptions, Transport } from '@nestjs/microservices'
import { UsersModule } from './users.module'

async function bootstrap() {
  const port = parseInt(process.env.USERS_CLIENT_PORT || '3001', 10)
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(UsersModule, {
    transport: Transport.TCP,
    options: {
      port: port,
    },
  })
  await app.listen()
  console.log(`👤 Users microservice running on port ${port}`)
}
bootstrap()
