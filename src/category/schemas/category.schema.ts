import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { ApiProperty } from "@nestjs/swagger";
import { HydratedDocument, ObjectId } from "mongoose";

export type CategoryDocument = HydratedDocument<Category>;

@Schema()
export class Category {
    @Prop()
    id: ObjectId

    @ApiProperty({
        examples:['Mercado', 'Lazer', 'Roupa']
    })
    @Prop()
    name: string
}

export const CategorySchema = SchemaFactory.createForClass(Category)
