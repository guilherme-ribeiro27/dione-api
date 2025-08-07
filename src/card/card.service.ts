import { Injectable } from '@nestjs/common';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';
import { Card } from './schema/card.schema';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';

@Injectable()
export class CardService {
  constructor(@InjectModel(Card.name) private cardModel: Model<Card>){}
  async create(createCardDto: CreateCardDto): Promise<Card>{
    const createdCard = new this.cardModel(createCardDto)
    return await createdCard.save();
  }

  findAll() :Promise<Card[]>{
    return this.cardModel.find().exec();
  }

  findOne(id: number) {
    return `This action returns a #${id} card`;
  }

  update(id: number, updateCardDto: UpdateCardDto) {
    return `This action updates a #${id} card`;
  }

  remove(id: number) {
    
    return `This action removes a #${id} card`;
  }
}
