/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { CategoryModule } from './category/category.module';
import { ExpenseTypeModule } from './expense-type/expense-type.module';
import { ExpenseModule } from './expense/expense.module';
import { CardModule } from './card/card.module';
import { InvoiceModule } from './invoice/invoice.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: './env/.env'
    }),
    MongooseModule.forRoot('mongodb://dione:dione@localhost:27017',{
      dbName:'dione'
    }),
    CategoryModule,
    ExpenseTypeModule,
    ExpenseModule,
    CardModule,
    InvoiceModule
  ],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
