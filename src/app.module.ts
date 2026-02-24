import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TicketsModule } from './tickets/tickets.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/Backend_Project'),
    AuthModule,
    UsersModule,
    TicketsModule,
  ],
})
export class AppModule {}