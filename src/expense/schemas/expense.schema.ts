import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document, SchemaTypes, type HydratedDocument } from 'mongoose';
import { Card } from 'src/card/schema/card.schema';
import type { ExpenseType } from 'src/expense-type/schemas/expense-type.schema';

export type ExpenseDocument = HydratedDocument<Expense>;
@Schema()
export class Expense extends Document{
  @ApiProperty({
    example: ['Monitor Samsung', 'Academia'],
  })
  @Prop({ required: true })
  name: string;

  @ApiProperty()
  @Prop({required:true})
  price:number;

  @ApiProperty()
  @Prop()
  splitted:boolean;

  @ApiProperty()
  @Prop()
  splitQnt:number;

  @ApiProperty()
  @Prop({required:true})
  loaned: boolean;

  @ApiProperty()
  @Prop()
  preview:boolean;

  @ApiProperty()
  @Prop()
  paid:boolean;

  @ApiProperty()
  @Prop({type:SchemaTypes.ObjectId, ref:'ExpenseType'})
  expenseType: ExpenseType

  @ApiProperty()
  @Prop({type: SchemaTypes.ObjectId, ref:'Card'})
  card: Card
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense)
