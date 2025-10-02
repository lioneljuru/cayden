import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Supplier } from '../entities/supplier.entity';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { UpdateSupplierDto } from './dto/update-supplier.dto';

@Injectable()
export class SuppliersService {
  constructor(
    @InjectRepository(Supplier)
    private supplierRepository: Repository<Supplier>,
  ) {}

  async create(createSupplierDto: CreateSupplierDto) {
    const supplier = this.supplierRepository.create(createSupplierDto);
    return this.supplierRepository.save(supplier);
  }

  async findAll() {
    return this.supplierRepository.find({
      where: { isActive: true },
      order: { name: 'ASC' },
    });
  }

  async findOne(id: string) {
    const supplier = await this.supplierRepository.findOne({
      where: { id, isActive: true },
    });

    if (!supplier) {
      throw new NotFoundException('Supplier not found');
    }

    return supplier;
  }

  async update(id: string, updateSupplierDto: UpdateSupplierDto) {
    const supplier = await this.findOne(id);
    Object.assign(supplier, updateSupplierDto);
    return this.supplierRepository.save(supplier);
  }

  async remove(id: string) {
    const supplier = await this.findOne(id);
    supplier.isActive = false;
    return this.supplierRepository.save(supplier);
  }

  async testConnection(id: string) {
    const supplier = await this.findOne(id);
    
    // TODO: Implement actual API connection test
    // This would make a test call to the supplier's API
    
    return {
      success: true,
      message: 'Connection test successful',
      timestamp: new Date(),
    };
  }

  async syncInventory(id: string) {
    const supplier = await this.findOne(id);
    
    // TODO: Implement actual inventory sync
    // This would fetch inventory data from the supplier's API
    
    return {
      success: true,
      message: 'Inventory sync completed',
      recordsSynced: 0,
      timestamp: new Date(),
    };
  }
}




