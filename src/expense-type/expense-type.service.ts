import { Injectable } from '@nestjs/common';
import { CreateExpenseTypeDto } from './dto/create-expense-type.dto';
import { InjectModel } from '@nestjs/mongoose';
import { ExpenseType } from './schemas/expense-type.schema';
import { Model } from 'mongoose';


@Injectable()
export class ExpenseTypeService {
  constructor(@InjectModel(ExpenseType.name) private expenseTypeModel: Model<ExpenseType>){}

  async create(createExpenseTypeDto: CreateExpenseTypeDto) : Promise<ExpenseType> {
    const createdExpenseType = new this.expenseTypeModel(createExpenseTypeDto)
    return await createdExpenseType.save()
  }

  findAll() : Promise<ExpenseType[]>{
    return this.expenseTypeModel.find().exec();
  }

  findOne(id: number) {
    return `This action returns a #${id} expenseType`;
  }

}
