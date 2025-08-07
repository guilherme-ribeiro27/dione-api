import { ApiProperty } from "@nestjs/swagger";

export class CreateInvoiceDto{

  @ApiProperty()
  month: number;

  @ApiProperty()
  year: number;
}
