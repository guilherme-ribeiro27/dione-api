import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { ApiProperty } from "@nestjs/swagger";
import { HydratedDocument, ObjectId } from "mongoose";

export type ExepenseTypeDocument = HydratedDocument<ExpenseType>;

@Schema()
export class ExpenseType {

    @ApiProperty({
        examples:['Crédito', 'PIX', 'Débito']
    })
    @Prop({required:true})
    name: string
}

export const ExepenseTypeSchema = SchemaFactory.createForClass(ExpenseType)
