import { Injectable } from '@nestjs/common';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Invoice } from './schemas/invoice.schema';
import type { Model } from 'mongoose';

@Injectable()
export class InvoiceService {
  constructor(@InjectModel(Invoice.name) private invoiceModel: Model<Invoice>){}

  async create(createInvoiceDto: CreateInvoiceDto) : Promise<Invoice>{
    const createdInvoice = await this.invoiceModel.create(createInvoiceDto)
    return createdInvoice.save();
  }

  async findAll(): Promise<Invoice[]> {
    const invoices = await this.invoiceModel.find()
    return invoices;
  }

  findOne(id: number) {
    return `This action returns a #${id} invoice`;
  }

  update(id: number, updateInvoiceDto: UpdateInvoiceDto) {
    return `This action updates a #${id} invoice`;
  }

  remove(id: number) {
    return `This action removes a #${id} invoice`;
  }

  findByMonthAndYear(month: number, year: number):Promise<Invoice>{
    return this.invoiceModel.findOne({month, year})
  }
}
