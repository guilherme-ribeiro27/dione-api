import { Module } from '@nestjs/common';
import { ExpenseService } from './expense.service';
import { ExpenseController } from './expense.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Expense, ExpenseSchema } from './schemas/expense.schema';
import { InvoiceModule } from 'src/invoice/invoice.module';
import { InvoiceService } from 'src/invoice/invoice.service';
import { Invoice, InvoiceSchema } from 'src/invoice/schemas/invoice.schema';

@Module({
  imports:[InvoiceModule, MongooseModule.forFeature([{name: Expense.name, schema: ExpenseSchema}]),
    InvoiceModule
  ], 
  controllers: [ExpenseController],
  providers: [ExpenseService, InvoiceService],
})
export class ExpenseModule {}
