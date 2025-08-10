import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DogsModule } from './dogs/dogs.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    DogsModule,
    MongooseModule.forRoot(
      'mongodb+srv://sunfortea123:lepJEWNPtHKh752o@clustertester.yhqehbe.mongodb.net/animal?retryWrites=true&w=majority&appName=ClusterTester',
    ),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
