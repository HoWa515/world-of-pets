import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { DogSchema } from './dog.schema';
import { Dog } from './dog.schema';
import { Model } from 'mongoose';
// import { CreateCatDto } from './dto/create-cat.dto';

@Injectable()
export class DogsService {
  constructor(@InjectModel(Dog.name) private dogModel: Model<Dog>) {}

  //   async create(createCatDto: CreateDogDto): Promise<Dog> {
  //     const createdCat = new this.dogModel(createCatDto);
  //     return createdCat.save();
  //   }

  async findAllDogs(): Promise<Dog[]> {
    return await this.dogModel.find().exec();
  }
}
