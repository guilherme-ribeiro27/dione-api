import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ExpenseTypeService } from './expense-type.service';
import { CreateExpenseTypeDto } from './dto/create-expense-type.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ExpenseType } from './schemas/expense-type.schema';

@ApiTags('ExpenseTypes')
@Controller('expense-type')
export class ExpenseTypeController {
  constructor(private readonly expenseTypeService: ExpenseTypeService) {}

  @Post()
  @ApiOperation({summary:'Cadastra um tipo de operação'})
  @ApiResponse({status:201,type:ExpenseType})
  async create(@Body() createExpenseTypeDto: CreateExpenseTypeDto):Promise<ExpenseType> {
    return await this.expenseTypeService.create(createExpenseTypeDto);
  }

  @Get()
  @ApiOperation({summary:'Busca todos os tipos de operação'})
  findAll() {
    return this.expenseTypeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.expenseTypeService.findOne(+id);
  }
}
