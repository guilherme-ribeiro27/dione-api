import { ApiProperty } from "@nestjs/swagger";

export class CreateExpenseDto {
  @ApiProperty()
  name:string;
  @ApiProperty()
  price:number;

  @ApiProperty()
  date: String;

  @ApiProperty({required:false})
  splitted?:boolean;
  @ApiProperty({required:false})
  splitQnt?:number;
  @ApiProperty()
  loaned:boolean
  @ApiProperty()
  preview:boolean;
  @ApiProperty()
  category:string;
  @ApiProperty()
  expenseType:string
  @ApiProperty()
  paid?: boolean
  @ApiProperty()
  card:string
}
