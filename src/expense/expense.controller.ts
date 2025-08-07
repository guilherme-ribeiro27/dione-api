import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
  Inject,
} from '@nestjs/common';
import { ExpenseService } from './expense.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import {InvoiceService} from 'src/invoice/invoice.service';

@ApiTags('Expenses')
@Controller('expense')
export class ExpenseController {
  constructor(
    private readonly expenseService: ExpenseService,
    private readonly invoiceService: InvoiceService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Cadastra um gasto' })
  @ApiResponse({ status: 201 })
  create(@Body() createExpenseDto: CreateExpenseDto) {
    return this.expenseService.create(createExpenseDto);
  }

  @Get()
  @ApiOperation({ summary: 'Retorna todos os gastos' })
  @ApiResponse({ status: 200 })
  findAll() {
    return this.expenseService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retorna o gasto pelo id' })
  @ApiResponse({ status: 200 })
  findOne(@Param('id') id: string) {
    return this.expenseService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualiza o gasto pelo id' })
  @ApiResponse({ status: 204 })
  update(@Param('id') id: string, @Body() updateExpenseDto: UpdateExpenseDto) {
    console.log(JSON.stringify(updateExpenseDto, null, 2));
    return this.expenseService.update(id, updateExpenseDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove o gasto pelo id' })
  @ApiResponse({ status: 204 })
  remove(@Param('id') id: string) {
    //TODO: excluir todos os ExpenseInvoice
    return this.expenseService.remove(id);
  }
}
