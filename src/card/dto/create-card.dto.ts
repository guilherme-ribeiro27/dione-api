import { ApiProperty } from "@nestjs/swagger";

export class CreateCardDto {
  @ApiProperty()
  name:string;

  //TODO: vincular a um usuário
}
