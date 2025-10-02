import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medicine } from '../entities/medicine.entity';
import { CreateMedicineDto } from './dto/create-medicine.dto';
import { UpdateMedicineDto } from './dto/update-medicine.dto';

@Injectable()
export class MedicinesService {
  constructor(
    @InjectRepository(Medicine)
    private medicineRepository: Repository<Medicine>,
  ) {}

  async create(createMedicineDto: CreateMedicineDto) {
    const medicine = this.medicineRepository.create(createMedicineDto);
    return this.medicineRepository.save(medicine);
  }

  async findAll(
    category?: string,
    prescriptionRequired?: boolean,
    limit = 20,
    offset = 0,
  ) {
    const query = this.medicineRepository
      .createQueryBuilder('medicine')
      .where('medicine.isActive = :isActive', { isActive: true });

    if (category) {
      query.andWhere('medicine.category = :category', { category });
    }

    if (prescriptionRequired !== undefined) {
      query.andWhere('medicine.prescriptionRequired = :prescriptionRequired', {
        prescriptionRequired,
      });
    }

    const [medicines, total] = await query
      .orderBy('medicine.name', 'ASC')
      .limit(limit)
      .offset(offset)
      .getManyAndCount();

    return {
      medicines,
      total,
      limit,
      offset,
    };
  }

  async findOne(id: string) {
    const medicine = await this.medicineRepository.findOne({
      where: { id, isActive: true },
    });

    if (!medicine) {
      throw new NotFoundException('Medicine not found');
    }

    return medicine;
  }

  async update(id: string, updateMedicineDto: UpdateMedicineDto) {
    const medicine = await this.findOne(id);
    Object.assign(medicine, updateMedicineDto);
    return this.medicineRepository.save(medicine);
  }

  async remove(id: string) {
    const medicine = await this.findOne(id);
    medicine.isActive = false;
    return this.medicineRepository.save(medicine);
  }

  async getCategories() {
    const categories = await this.medicineRepository
      .createQueryBuilder('medicine')
      .select('medicine.category', 'category')
      .where('medicine.isActive = :isActive', { isActive: true })
      .groupBy('medicine.category')
      .orderBy('medicine.category', 'ASC')
      .getRawMany();

    return categories.map((item) => item.category);
  }

  async search(query: string, limit = 10) {
    return this.medicineRepository
      .createQueryBuilder('medicine')
      .where('medicine.isActive = :isActive', { isActive: true })
      .andWhere(
        '(LOWER(medicine.name) LIKE LOWER(:query) OR LOWER(medicine.genericName) LIKE LOWER(:query))',
        { query: `%${query}%` },
      )
      .orderBy('medicine.searchCount', 'DESC')
      .limit(limit)
      .getMany();
  }
}




