import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { ApiProperty } from "@nestjs/swagger";
import  { Document, type HydratedDocument } from "mongoose";

export type InvoiceDocument = HydratedDocument<Invoice>;

@Schema()
export class Invoice extends Document{
  @ApiProperty()
  @Prop({required:true})
  month: number;

  @ApiProperty()
  @Prop({required:true})
  year: number;
}

export const InvoiceSchema = SchemaFactory.createForClass(Invoice)
