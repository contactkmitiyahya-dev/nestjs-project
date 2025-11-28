import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { users } from './entities/users/users.entity';
import { userController } from './controllers/userController';
import { userService } from './entities/users/users.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type : 'mongodb',
      host:'localhost',
      port:27017,
      database:'nestJs',
      entities:[users],
      synchronize:true
    }),
    TypeOrmModule.forFeature([users])
  ],
  controllers: [AppController,userController],
  providers: [AppService,userService],
})
export class AppModule {}
