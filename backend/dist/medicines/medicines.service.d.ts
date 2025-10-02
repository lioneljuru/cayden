import { Repository } from 'typeorm';
import { Medicine } from '../entities/medicine.entity';
import { CreateMedicineDto } from './dto/create-medicine.dto';
import { UpdateMedicineDto } from './dto/update-medicine.dto';
export declare class MedicinesService {
    private medicineRepository;
    constructor(medicineRepository: Repository<Medicine>);
    create(createMedicineDto: CreateMedicineDto): Promise<Medicine>;
    findAll(category?: string, prescriptionRequired?: boolean, limit?: number, offset?: number): Promise<{
        medicines: Medicine[];
        total: number;
        limit: number;
        offset: number;
    }>;
    findOne(id: string): Promise<Medicine>;
    update(id: string, updateMedicineDto: UpdateMedicineDto): Promise<Medicine>;
    remove(id: string): Promise<Medicine>;
    getCategories(): Promise<any[]>;
    search(query: string, limit?: number): Promise<Medicine[]>;
}
