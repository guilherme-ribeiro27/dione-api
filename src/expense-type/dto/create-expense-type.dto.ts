import { ApiProperty } from "@nestjs/swagger";

export class CreateExpenseTypeDto {
    @ApiProperty()
    name: string
}
