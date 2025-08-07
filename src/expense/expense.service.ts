import { Injectable } from '@nestjs/common';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Card } from 'src/card/schema/card.schema';
import { Expense } from './schemas/expense.schema';
import type { Model } from 'mongoose';

@Injectable()
export class ExpenseService {
  constructor(@InjectModel(Expense.name) private expenseModel: Model<Expense>){}
  async create(createExpenseDto: CreateExpenseDto) {
    const createdExpense = new this.expenseModel(createExpenseDto)
    return await createdExpense.save();
  }

  async findAll():Promise<Expense[]> {
    const result = await this.expenseModel.find()
    .populate('card', 'name')
    .populate('expenseType', 'name')
    .exec()
    return result;
  }

  async findOne(id: string): Promise<Expense> {
    return await this.expenseModel.findById(id);
  }

  async update(id: string, updateExpenseDto: UpdateExpenseDto) {
    const update = updateExpenseDto
    const updatedExpense = await this.expenseModel.findByIdAndUpdate(id, update,{new:true})
    return updatedExpense;
  }

  async remove(id: string): Promise<boolean> {
    return await this.expenseModel.findByIdAndDelete(id);
  }
}
