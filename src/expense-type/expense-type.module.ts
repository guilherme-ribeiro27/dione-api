import { Module } from '@nestjs/common';
import { ExpenseTypeService } from './expense-type.service';
import { ExpenseTypeController } from './expense-type.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { ExepenseTypeSchema, ExpenseType } from './schemas/expense-type.schema';

@Module({
  imports:[MongooseModule.forFeature([{name:ExpenseType.name, schema: ExepenseTypeSchema}])],
  controllers: [ExpenseTypeController],
  providers: [ExpenseTypeService],
})
export class ExpenseTypeModule {}
